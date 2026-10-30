export interface CreateShipmentOrderParams {
  orderId: string;
  pickupLocation: string;
  billingCustomerName: string;
  billingAddress: string;
  billingCity: string;
  billingPincode: string;
  billingState: string;
  billingCountry: string;
  billingEmail: string;
  billingPhone: string;
  orderItems: Array<{
    name: string;
    sku: string;
    units: number;
    sellingPrice: number;
  }>;
  subTotal: number;
  length: number;
  breadth: number;
  height: number;
  weight: number; // kg
}

export interface ShipmentTrackingResult {
  awbCode: string;
  currentStatus: string;
  carrierName: string;
  trackingHistory: Array<{
    date: string;
    status: string;
    activity: string;
    location: string;
  }>;
}

export interface IShippingService {
  createShipment(
    params: CreateShipmentOrderParams,
  ): Promise<{ shipmentId: string; awbCode: string }>;
  trackShipment(awbCode: string): Promise<ShipmentTrackingResult>;
  cancelShipment(awbCode: string): Promise<boolean>;
}
