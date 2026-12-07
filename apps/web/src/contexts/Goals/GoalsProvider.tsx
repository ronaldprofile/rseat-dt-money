import { ReactNode, useMemo, useState } from "react";
import { GoalsContext } from "./GoalsContext";
import { MonthKey, currentMonthKey } from "../../utils/month";

interface GoalsContextProviderProps {
  children: ReactNode;
}

export function GoalsContextProvider({ children }: GoalsContextProviderProps) {
  const [selectedMonth, setSelectedMonth] = useState<MonthKey>(() =>
    currentMonthKey()
  );

  const value = useMemo(
    () => ({ selectedMonth, setSelectedMonth }),
    [selectedMonth]
  );

  return <GoalsContext.Provider value={value}>{children}</GoalsContext.Provider>;
}
