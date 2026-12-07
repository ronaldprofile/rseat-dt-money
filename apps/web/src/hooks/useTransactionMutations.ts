import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
  CreateTransactionData,
  createTransaction,
  deleteTransaction,
  updateTransaction,
} from "../services/transactions";
import { transactionsKey } from "./useTransactions";

// Any change can move the summary and every payment status, so all the
// transaction queries are refetched
function useInvalidateTransactions() {
  const queryClient = useQueryClient();

  return () => queryClient.invalidateQueries({ queryKey: transactionsKey });
}

export function useCreateTransaction() {
  const invalidate = useInvalidateTransactions();

  return useMutation({
    mutationFn: (data: CreateTransactionData) => createTransaction(data),
    onSuccess: invalidate,
  });
}

export function useUpdateTransaction() {
  const invalidate = useInvalidateTransactions();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: CreateTransactionData }) =>
      updateTransaction(id, data),
    onSuccess: invalidate,
  });
}

export function useDeleteTransaction() {
  const invalidate = useInvalidateTransactions();

  return useMutation({
    mutationFn: (id: string) => deleteTransaction(id),
    onSuccess: invalidate,
  });
}
