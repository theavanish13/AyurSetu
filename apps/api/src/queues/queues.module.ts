// AyurSetu Background Queues Module (AYU-BE-008)
// Standard: BullMQ queue cluster registration, worker processors, and statutory cron schedulers.

import { Module, Global } from '@nestjs/common';
import { BullModule } from '@nestjs/bullmq';
import { ScheduleModule } from '@nestjs/schedule';
import { AppConfigModule } from '../config/app-config.module';
import { AppConfigService } from '../config/app-config.service';
import { PrismaModule } from '../database/prisma.module';
import { QUEUES } from './queue.constants';
import { createRedisConnectionOptions, getDefaultQueueOptions } from './queue.config';
import { QueuesService } from './queues.service';
import { EmailNotificationWorker } from './workers/email-notification.worker';
import { DocumentProcessingWorker } from './workers/document-processing.worker';
import { LicenseExpiryCronWorker } from './workers/license-expiry-cron.worker';
import { PaymentReconciliationWorker } from './workers/payment-reconciliation.worker';

@Global()
@Module({
  imports: [
    AppConfigModule,
    PrismaModule,
    ScheduleModule.forRoot(),
    BullModule.forRootAsync({
      imports: [AppConfigModule],
      inject: [AppConfigService],
      useFactory: (config: AppConfigService) => ({
        connection: createRedisConnectionOptions(config),
      }),
    }),
    BullModule.registerQueueAsync(
      {
        name: QUEUES.NOTIFICATIONS,
        imports: [AppConfigModule],
        inject: [AppConfigService],
        useFactory: (config: AppConfigService) => getDefaultQueueOptions(config),
      },
      {
        name: QUEUES.DOC_PROCESSING,
        imports: [AppConfigModule],
        inject: [AppConfigService],
        useFactory: (config: AppConfigService) => getDefaultQueueOptions(config),
      },
      {
        name: QUEUES.LICENSE_EXPIRY,
        imports: [AppConfigModule],
        inject: [AppConfigService],
        useFactory: (config: AppConfigService) => getDefaultQueueOptions(config),
      },
      {
        name: QUEUES.PAYMENT_RECON,
        imports: [AppConfigModule],
        inject: [AppConfigService],
        useFactory: (config: AppConfigService) => getDefaultQueueOptions(config),
      },
      {
        name: QUEUES.DEAD_LETTER,
        imports: [AppConfigModule],
        inject: [AppConfigService],
        useFactory: (config: AppConfigService) => getDefaultQueueOptions(config),
      },
    ),
  ],
  providers: [
    QueuesService,
    EmailNotificationWorker,
    DocumentProcessingWorker,
    LicenseExpiryCronWorker,
    PaymentReconciliationWorker,
  ],
  exports: [
    BullModule,
    QueuesService,
    EmailNotificationWorker,
    DocumentProcessingWorker,
    LicenseExpiryCronWorker,
    PaymentReconciliationWorker,
  ],
})
export class QueuesModule {}

