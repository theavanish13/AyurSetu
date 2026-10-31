// AyurSetu PaymentReconciliationWorker Unit & Integration Spec (AYU-BE-008-05)
// Standard: Verifies dropped webhook reconciliation, escrow holds, inventory restoration, and DLQ routing.

import { Test, TestingModule } from '@nestjs/testing';
import { Job } from 'bullmq';
import { PaymentStatus, OrderStatus, EscrowStatus } from '@prisma/client';
import { PaymentReconciliationWorker } from '../workers/payment-reconciliation.worker';
import { PrismaService } from '../../database/prisma.service';
import { QueuesService } from '../queues.service';
import { PaymentReconciliationJobPayload } from '../interfaces/queue-jobs.interface';
import { QUEUES, JobPriority } from '../queue.constants';

describe('PaymentReconciliationWorker (AYU-BE-008-05)', () => {
  let worker: PaymentReconciliationWorker;
  let prisma: Partial<Record<keyof PrismaService, any>>;
  let queuesService: Partial<Record<keyof QueuesService, jest.Mock>>;

  const mockOrderId = 'a1eebc99-9c0b-4ef8-bb6d-6bb9bd380a11';
  const mockPaymentId = 'b1eebc99-9c0b-4ef8-bb6d-6bb9bd380a22';
  const mockVariantId = 'c1eebc99-9c0b-4ef8-bb6d-6bb9bd380a33';
  const mockInventoryId = 'd1eebc99-9c0b-4ef8-bb6d-6bb9bd380a44';

  beforeEach(async () => {
    prisma = {
      payment: {
        findMany: jest.fn(),
        update: jest.fn(),
      },
      order: {
        update: jest.fn(),
      },
      escrowHold: {
        update: jest.fn(),
      },
      inventoryItem: {
        findFirst: jest.fn(),
        update: jest.fn(),
      },
    };

    queuesService = {
      enqueuePaymentReconciliation: jest.fn().mockResolvedValue({ id: 'pay-sweep-1' } as Job),
      enqueueEmail: jest.fn().mockResolvedValue({ id: 'email-receipt-1' } as Job),
      routeToDeadLetter: jest.fn().mockResolvedValue({ id: 'dlq-1' } as Job),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        PaymentReconciliationWorker,
        { provide: PrismaService, useValue: prisma },
        { provide: QueuesService, useValue: queuesService },
      ],
    }).compile();

    worker = module.get<PaymentReconciliationWorker>(PaymentReconciliationWorker);
  });

  describe('handleTenMinuteSweep()', () => {
    it('schedules 10-minute sweep job in BullMQ', async () => {
      await worker.handleTenMinuteSweep();

      expect(queuesService.enqueuePaymentReconciliation).toHaveBeenCalledWith({
        maxAgeMinutes: 15,
        batchSize: 50,
      });
    });
  });

  describe('process() - Gateway Reconciliation', () => {
    it('reconciles captured payment: updates payment to CAPTURED, confirms order, sets escrow to HELD, and emails receipt', async () => {
      const pastDate = new Date(Date.now() - 20 * 60 * 1000); // 20 minutes ago

      prisma.payment.findMany.mockResolvedValue([
        {
          id: mockPaymentId,
          orderId: mockOrderId,
          gateway: 'RAZORPAY',
          razorpayOrderId: 'order_captured_12345',
          amountPaise: BigInt(150000), // INR 1500.00
          status: PaymentStatus.CREATED,
          createdAt: pastDate,
          order: {
            id: mockOrderId,
            orderNumber: 'ORD-2026-9001',
            organizationId: 'org-uuid-1',
            customer: {
              email: 'buyer@ayurveda.in',
              firstName: 'Vaidya',
              lastName: 'Sharma',
            },
            items: [],
            escrowHold: {
              id: 'escrow-uuid-1',
              status: EscrowStatus.HELD,
            },
          },
        },
      ]);

      const mockJob = {
        id: 'job-pay-recon-1',
        data: { maxAgeMinutes: 15, batchSize: 50 } as PaymentReconciliationJobPayload,
      } as unknown as Job<PaymentReconciliationJobPayload>;

      const result = await worker.process(mockJob);

      expect(result.success).toBe(true);
      expect(result.metadata?.reconciledCapturedCount).toBe(1);

      // Payment updated to CAPTURED
      expect(prisma.payment.update).toHaveBeenCalledWith({
        where: { id: mockPaymentId },
        data: {
          status: PaymentStatus.CAPTURED,
          razorpayPaymentId: 'pay_ordercaptured12345',
        },
      });

      // Order updated to ORDER_PLACED
      expect(prisma.order.update).toHaveBeenCalledWith({
        where: { id: mockOrderId },
        data: { status: OrderStatus.ORDER_PLACED },
      });

      // Escrow marked HELD
      expect(prisma.escrowHold.update).toHaveBeenCalledWith({
        where: { id: 'escrow-uuid-1' },
        data: { status: EscrowStatus.HELD },
      });

      // Receipt emailed
      expect(queuesService.enqueueEmail).toHaveBeenCalledWith(
        expect.objectContaining({
          recipientEmail: 'buyer@ayurveda.in',
          templateId: 'PAYMENT_RECEIPT',
          priority: JobPriority.HIGH,
        }),
      );
    });

    it('cancels abandoned payment (>30m), marks order CANCELLED, and releases reserved inventory', async () => {
      const abandonedDate = new Date(Date.now() - 45 * 60 * 1000); // 45 minutes ago

      prisma.payment.findMany.mockResolvedValue([
        {
          id: mockPaymentId,
          orderId: mockOrderId,
          gateway: 'RAZORPAY',
          razorpayOrderId: 'order_abandoned_pending_999',
          amountPaise: BigInt(50000),
          status: PaymentStatus.CREATED,
          createdAt: abandonedDate,
          order: {
            id: mockOrderId,
            orderNumber: 'ORD-2026-ABANDONED',
            items: [
              {
                variantId: mockVariantId,
                quantity: 5,
              },
            ],
            escrowHold: null,
          },
        },
      ]);

      prisma.inventoryItem.findFirst.mockResolvedValue({
        id: mockInventoryId,
        variantId: mockVariantId,
        quantityOnHand: 20,
        quantityReserved: 5,
      });

      const mockJob = {
        id: 'job-pay-recon-2',
        data: { maxAgeMinutes: 15, batchSize: 50 } as PaymentReconciliationJobPayload,
      } as unknown as Job<PaymentReconciliationJobPayload>;

      const result = await worker.process(mockJob);

      expect(result.success).toBe(true);
      expect(result.metadata?.reconciledFailedCount).toBe(1);
      expect(result.metadata?.releasedStockCount).toBe(5);

      // Payment failed
      expect(prisma.payment.update).toHaveBeenCalledWith({
        where: { id: mockPaymentId },
        data: { status: PaymentStatus.FAILED },
      });

      // Order cancelled
      expect(prisma.order.update).toHaveBeenCalledWith({
        where: { id: mockOrderId },
        data: { status: OrderStatus.CANCELLED },
      });

      // Reserved stock released: 5 - 5 = 0
      expect(prisma.inventoryItem.update).toHaveBeenCalledWith({
        where: { id: mockInventoryId },
        data: { quantityReserved: 0 },
      });
    });
  });

  describe('onFailed()', () => {
    it('routes failed reconciliation job to Dead Letter Queue', async () => {
      const mockJob = {
        id: 'job-recon-fail',
        data: { maxAgeMinutes: 15 },
      } as unknown as Job<PaymentReconciliationJobPayload>;

      const error = new Error('Razorpay Gateway API 502 Bad Gateway');
      await worker.onFailed(mockJob, error);

      expect(queuesService.routeToDeadLetter).toHaveBeenCalledWith(
        QUEUES.PAYMENT_RECON,
        mockJob,
        error,
      );
    });
  });
});
