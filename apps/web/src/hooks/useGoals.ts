import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { MonthlyGoals, deleteGoal, fetchGoals, saveGoal } from "../services/goals";
import { MonthKey } from "../utils/month";

const goalsKey = ["goals"] as const;

const noGoals: MonthlyGoals = {};

export function useGoals() {
  const { data } = useQuery({
    queryKey: goalsKey,
    queryFn: fetchGoals,
  });

  return data ?? noGoals;
}

export function useSetGoal() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ month, value }: { month: MonthKey; value: number }) =>
      saveGoal(month, value),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: goalsKey }),
  });
}

export function useRemoveGoal() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (month: MonthKey) => deleteGoal(month),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: goalsKey }),
  });
}
