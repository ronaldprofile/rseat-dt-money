import { Category } from "../constants/categories";
import { OutcomePayment } from "../utils/paymentStatus";
import { api } from "./api";

export type TransactionType = "income" | "outcome";

export type TransactionTypeFilter = "all" | TransactionType;

export type TransactionSortOrder = "date-desc" | "price-desc" | "price-asc";

// paymentStatus and remaining only come on outcomes
export interface Transaction extends Partial<OutcomePayment> {
  id: string;
  description: string;
  category: Category;
  price: number;
  type: TransactionType;
  created_at: string;
}

export interface CreateTransactionData {
  description: string;
  category: Category;
  price: number;
  type: TransactionType;
}

export interface TransactionFilters {
  query: string;
  type: TransactionTypeFilter;
  sort: TransactionSortOrder;
}

export interface TransactionSummary {
  income: number;
  outcome: number;
  total: number;
}

export interface PaymentOverview {
  unpaidTotal: number;
  unpaidCount: number;
  outcomeCount: number;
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
