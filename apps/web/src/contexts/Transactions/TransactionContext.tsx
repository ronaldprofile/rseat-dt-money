import { createContext } from "use-context-selector";
import {
  TransactionSortOrder,
  TransactionTypeFilter,
} from "../../services/transactions";

interface TransactionContextType {
  query: string;
  setQuery: (query: string) => void;
  typeFilter: TransactionTypeFilter;
  setTypeFilter: (type: TransactionTypeFilter) => void;
  sortOrder: TransactionSortOrder;
  setSortOrder: (order: TransactionSortOrder) => void;
}

export const TransactionsContext = createContext({} as TransactionContextType);
