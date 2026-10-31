// AyurSetu Interactive Transaction Manager
// Standard: Managed multi-table Prisma interactive transactions with retry and rollback guarantees.

import { Injectable, Logger } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from './prisma.service';
import { TransactionOptions } from './types';

@Injectable()
export class TransactionManager {
  private readonly logger = new Logger(TransactionManager.name);

  constructor(private readonly prisma: PrismaService) {}

  /**
   * Executes a callback within an isolated, atomic Prisma interactive transaction.
   * If any exception is thrown inside the callback, the transaction is automatically rolled back.
   * Automatically retries transient serialization or deadlock errors when retries > 0.
   */
  async run<T>(
    operation: (tx: Prisma.TransactionClient) => Promise<T>,
    options?: TransactionOptions,
  ): Promise<T> {
    const maxWait = options?.maxWait ?? 5000;
    const timeout = options?.timeout ?? 10000;
    const isolationLevel = options?.isolationLevel;
    const maxRetries = options?.retries ?? 2;

    let attempt = 0;
    const startTime = Date.now();

    while (attempt <= maxRetries) {
      try {
        const result = await this.prisma.$transaction(
          async (tx) => {
            return await operation(tx);
          },
          {
            maxWait,
            timeout,
            isolationLevel,
          },
        );

        const duration = Date.now() - startTime;
        this.logger.debug?.(
          `[TRANSACTION] Committed successfully in ${duration}ms (attempts: ${attempt + 1})`,
        );

        return result;
      } catch (error: any) {
        attempt++;
        const duration = Date.now() - startTime;

        // Check if error is transient (e.g. Prisma code P2034 for write conflicts or deadlocks)
        const isTransientError =
          error?.code === 'P2034' ||
          error?.message?.includes('Transaction deadlock') ||
          error?.message?.includes('write conflict') ||
          error?.message?.includes('could not serialize access');

        if (isTransientError && attempt <= maxRetries) {
          const backoffMs = Math.min(100 * Math.pow(2, attempt), 1000);
          this.logger.warn(
            `[TRANSACTION RETRY] Transient conflict detected (code: ${error?.code || 'unknown'}). ` +
              `Retrying in ${backoffMs}ms (attempt ${attempt}/${maxRetries})...`,
          );
          await new Promise((resolve) => setTimeout(resolve, backoffMs));
          continue;
        }

        this.logger.error(
          `[TRANSACTION ABORTED] Rolled back after ${duration}ms (attempt ${attempt}): ${error?.message || error}`,
        );
        throw error;
      }
    }

    throw new Error('Transaction failed after exceeding maximum retry attempts');
  }

  /**
   * Executes an array of Prisma promises in an atomic batch transaction.
   */
  async runBatch<T extends Prisma.PrismaPromise<any>[]>(
    operations: [...T],
    options?: { isolationLevel?: Prisma.TransactionIsolationLevel },
  ): Promise<any> {
    return this.prisma.$transaction(operations, options);
  }
}

