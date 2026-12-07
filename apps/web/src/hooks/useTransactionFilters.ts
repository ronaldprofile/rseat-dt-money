import { useMemo } from "react";
import { useContextSelector } from "use-context-selector";
import { TransactionsContext } from "../contexts/Transactions/TransactionContext";
import { TransactionFilters } from "../services/transactions";

// The filters the user picked, in the shape the API expects
export function useTransactionFilters(): TransactionFilters {
  const query = useContextSelector(TransactionsContext, (ctx) => ctx.query);

  const type = useContextSelector(
    TransactionsContext,
    (ctx) => ctx.typeFilter
  );

  const sort = useContextSelector(TransactionsContext, (ctx) => ctx.sortOrder);

  return useMemo(() => ({ query, type, sort }), [query, type, sort]);
}
