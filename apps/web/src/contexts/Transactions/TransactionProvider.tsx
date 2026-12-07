import { ReactNode, useMemo, useState } from "react";
import { TransactionsContext } from "./TransactionContext";
import {
  TransactionSortOrder,
  TransactionTypeFilter,
} from "../../services/transactions";

interface TransactionsContextProviderProps {
  children: ReactNode;
}

export function TransactionsContextProvider({
  children,
}: TransactionsContextProviderProps) {
  const [query, setQuery] = useState("");

  const [typeFilter, setTypeFilter] = useState<TransactionTypeFilter>("all");

  const [sortOrder, setSortOrder] =
    useState<TransactionSortOrder>("date-desc");

  const value = useMemo(
    () => ({ query, setQuery, typeFilter, setTypeFilter, sortOrder, setSortOrder }),
    [query, typeFilter, sortOrder]
  );

  return (
    <TransactionsContext.Provider value={value}>
      {children}
    </TransactionsContext.Provider>
  );
}
