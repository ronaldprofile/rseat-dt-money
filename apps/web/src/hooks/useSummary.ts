import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { fetchTransactionSummary } from "../services/transactions";
import { transactionsKey } from "./useTransactions";
import { useTransactionFilters } from "./useTransactionFilters";

const emptySummary = { total: 0, income: 0, outcome: 0 };

// Totals the filtered list, so the cards follow the active search and filter
export function useSummary() {
  const filters = useTransactionFilters();

  const { data } = useQuery({
    queryKey: [...transactionsKey, "summary", filters],
    queryFn: () => fetchTransactionSummary(filters),
    placeholderData: keepPreviousData,
  });

  return {
    summary: data ?? emptySummary,
  };
}
