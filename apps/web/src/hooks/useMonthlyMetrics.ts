import { useMemo } from "react";
import { useContextSelector } from "use-context-selector";
import { GoalsContext } from "../contexts/Goals/GoalsContext";
import {
  emptyMonthSummary,
  getBestMonth,
  getGoalProgress,
  groupByMonth,
} from "../utils/monthlyMetrics";
import { useAllTransactions } from "./useTransactions";
import { useGoals } from "./useGoals";

const noTransactions: never[] = [];

export function useMonthlyMetrics() {
  const { data: allTransactions = noTransactions } = useAllTransactions();

  const goals = useGoals();

  const selectedMonth = useContextSelector(
    GoalsContext,
    (ctx) => ctx.selectedMonth
  );

  const byMonth = useMemo(
    () => groupByMonth(allTransactions),
    [allTransactions]
  );

  const bestMonth = useMemo(() => getBestMonth(byMonth), [byMonth]);

  const selected = useMemo(() => {
    const summary =
      byMonth.find((month) => month.month === selectedMonth) ??
      emptyMonthSummary(selectedMonth);

    return {
      ...summary,
      ...getGoalProgress(selectedMonth, summary.sold, goals[selectedMonth]),
    };
  }, [byMonth, goals, selectedMonth]);

  return {
    selected,
    byMonth,
    bestMonth,
    goals,
  };
}
