import { useQuery } from "@tanstack/react-query";
import { fetchPaymentOverview } from "../services/transactions";
import { transactionsKey } from "./useTransactions";

// Computed over the whole list on the API, so filters never change a status
export function usePaymentStatus() {
  return useQuery({
    queryKey: [...transactionsKey, "payment-overview"],
    queryFn: fetchPaymentOverview,
  });
}
