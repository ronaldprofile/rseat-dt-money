import {
  PaymentOverview,
  Transaction,
  TransactionBody,
  TransactionSortOrder,
  TransactionSummary,
  TransactionType,
} from "@dt-money/shared";
import { api } from "./api";

export type {
  PaymentOverview,
  Transaction,
  TransactionSortOrder,
  TransactionSummary,
  TransactionType,
};

export type TransactionTypeFilter = "all" | TransactionType;

export type CreateTransactionData = TransactionBody;

export interface TransactionFilters {
  query: string;
  type: TransactionTypeFilter;
  sort: TransactionSortOrder;
}

function toParams({ query, type, sort }: TransactionFilters) {
  return { q: query || undefined, type, sort };
}

export async function fetchTransactions(filters: TransactionFilters) {
  const { data } = await api.get<Transaction[]>("/transactions", {
    params: toParams(filters),
  });

  return data;
}

export async function fetchTransactionSummary(filters: TransactionFilters) {
  const { data } = await api.get<TransactionSummary>("/transactions/summary", {
    params: toParams(filters),
  });

  return data;
}

export async function fetchPaymentOverview() {
  const { data } = await api.get<PaymentOverview>(
    "/transactions/payment-overview"
  );

  return data;
}

export async function createTransaction(body: CreateTransactionData) {
  const { data } = await api.post<Transaction>("/transactions", body);

  return data;
}

export async function updateTransaction(
  id: string,
  body: CreateTransactionData
) {
  const { data } = await api.put<Transaction>(`/transactions/${id}`, body);

  return data;
}

export async function deleteTransaction(id: string) {
  await api.delete(`/transactions/${id}`);
}
