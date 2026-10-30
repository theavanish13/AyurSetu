export interface CreateOrderParams {
  amount: number; // in paise (e.g. 10000 = INR 100)
  currency: "INR";
  receipt: string;
  notes?: Record<string, string>;
}

export interface PaymentOrderResult {
  orderId: string;
  amount: number;
  currency: string;
  status: string;
}

export interface VerifyPaymentParams {
  orderId: string;
  paymentId: string;
  signature: string;
}

export interface IPaymentGateway {
  createOrder(params: CreateOrderParams): Promise<PaymentOrderResult>;
  verifyPaymentSignature(params: VerifyPaymentParams): boolean;
  fetchPayment(paymentId: string): Promise<unknown>;
}
