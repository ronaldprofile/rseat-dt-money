import { MonthlyGoals } from "@dt-money/shared";
import { MonthKey } from "../utils/month";
import { api } from "./api";

export type { MonthlyGoals };

export async function fetchGoals() {
  const { data } = await api.get<MonthlyGoals>("/goals");

  return data;
}

export async function saveGoal(month: MonthKey, value: number) {
  await api.put(`/goals/${month}`, { value });
}

export async function deleteGoal(month: MonthKey) {
  await api.delete(`/goals/${month}`);
}
