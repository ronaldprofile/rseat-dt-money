import { keepPreviousData, useQuery } from "@tanstack/react-query";
import {
  TransactionFilters,
  fetchTransactions,
} from "../services/transactions";
import { useTransactionFilters } from "./useTransactionFilters";

export const transactionsKey = ["transactions"] as const;

export const DEFAULT_FILTERS: TransactionFilters = {
  query: "",
  type: "all",
  sort: "date-desc",
};

export function useTransactionsList(filters: TransactionFilters) {
  return useQuery({
    queryKey: [...transactionsKey, "list", filters],
    queryFn: () => fetchTransactions(filters),
    placeholderData: keepPreviousData,
  });
}

// Follows the active search, type filter and sorting
export function useTransactions() {
  const filters = useTransactionFilters();

  return useTransactionsList(filters);
}

// Ignores the filters, so search and sorting never change what is derived
// from the whole list (monthly metrics)
export function useAllTransactions() {
  return useTransactionsList(DEFAULT_FILTERS);
}
