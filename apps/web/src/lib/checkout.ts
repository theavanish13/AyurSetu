export const GST_RATE = 0.12; // statutory AYUSH rate
export const FREE_SHIPPING_THRESHOLD = 499;
export const STANDARD_SHIPPING_FEE = 49;
export const EXPRESS_SHIPPING_FEE = 99;
export const COD_FEE = 30;

export type DeliveryMethod = "STANDARD" | "EXPRESS";
export type PaymentMethod = "ONLINE" | "COD";

export const COUPONS: Record<string, { label: string; percent: number; min: number }> = {
  AYUR10: { label: "10% off your order", percent: 10, min: 0 },
  WELCOME5: { label: "5% off your order", percent: 5, min: 0 },
};

export const DELIVERY_OPTIONS: Record<DeliveryMethod, { label: string; eta: string }> = {
  STANDARD: { label: "Standard delivery", eta: "3–5 business days" },
  EXPRESS: { label: "Express delivery", eta: "1–2 business days" },
};

export const INDIAN_STATES = [
  "Andhra Pradesh","Arunachal Pradesh","Assam","Bihar","Chhattisgarh","Goa","Gujarat","Haryana","Himachal Pradesh",
  "Jharkhand","Karnataka","Kerala","Madhya Pradesh","Maharashtra","Manipur","Meghalaya","Mizoram","Nagaland","Odisha",
  "Punjab","Rajasthan","Sikkim","Tamil Nadu","Telangana","Tripura","Uttar Pradesh","Uttarakhand","West Bengal",
  "Andaman and Nicobar Islands","Chandigarh","Dadra and Nagar Haveli and Daman and Diu","Delhi","Jammu and Kashmir",
  "Ladakh","Lakshadweep","Puducherry",
];

export interface PriceBreakdown {
  subtotal: number;
  discount: number;
  shipping: number;
  codFee: number;
  tax: number;
  total: number;
  freeShippingGap: number;
}

const round2 = (n: number) => Math.round(n * 100) / 100;

export function priceOrder(
  subtotal: number,
  opts: { couponCode?: string | null; delivery: DeliveryMethod; payment: PaymentMethod },
): PriceBreakdown {
  const coupon = opts.couponCode ? COUPONS[opts.couponCode] : undefined;
  const discount = coupon && subtotal >= coupon.min ? round2((subtotal * coupon.percent) / 100) : 0;
  const net = subtotal - discount;
  const standardFree = net >= FREE_SHIPPING_THRESHOLD;
  const shipping =
    subtotal === 0 ? 0 : opts.delivery === "EXPRESS" ? EXPRESS_SHIPPING_FEE : standardFree ? 0 : STANDARD_SHIPPING_FEE;
  const codFee = subtotal > 0 && opts.payment === "COD" ? COD_FEE : 0;
  const tax = round2(net * GST_RATE);
  const total = round2(net + tax + shipping + codFee);
  return {
    subtotal,
    discount,
    shipping,
    codFee,
    tax,
    total,
    freeShippingGap: Math.max(0, FREE_SHIPPING_THRESHOLD - net),
  };
}

export const formatINR = (n: number) =>
  "₹" + n.toLocaleString("en-IN", { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 });
