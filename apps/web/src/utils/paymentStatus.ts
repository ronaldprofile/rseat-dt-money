export type PaymentStatus = "paid" | "partial" | "unpaid";

export interface OutcomePayment {
  paymentStatus: PaymentStatus;
  // How much of the outcome the overall balance does not cover, in BRL
  remaining: number;
}
