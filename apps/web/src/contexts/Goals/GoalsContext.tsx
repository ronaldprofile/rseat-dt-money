import { createContext } from "use-context-selector";
import { MonthKey } from "../../utils/month";

interface GoalsContextType {
  selectedMonth: MonthKey;
  setSelectedMonth: (month: MonthKey) => void;
}

export const GoalsContext = createContext({} as GoalsContextType);
