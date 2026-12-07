import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { X } from "phosphor-react";
import { useGoals, useRemoveGoal, useSetGoal } from "../../hooks/useGoals";
import { MonthKey, formatMonth } from "../../utils/month";
import * as Dialog from "@radix-ui/react-dialog";
import * as zod from "zod";
import * as G from "./styles";

interface GoalModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  month: MonthKey;
}

const goalFormSchema = zod.object({
  value: zod.number().positive(),
});

type GoalFormInputs = zod.infer<typeof goalFormSchema>;

export function GoalModal({ open, onOpenChange, month }: GoalModalProps) {
  const {
    handleSubmit,
    register,
    reset,
    formState: { isSubmitting },
  } = useForm<GoalFormInputs>({
    resolver: zodResolver(goalFormSchema),
  });

  const currentGoal = useGoals()[month];

  const { mutateAsync: setGoal } = useSetGoal();

  const { mutateAsync: removeGoal } = useRemoveGoal();

  useEffect(() => {
    if (!open) {
      return;
    }

    reset({ value: currentGoal });
  }, [open, currentGoal, reset]);

  async function handleSubmitGoal(data: GoalFormInputs) {
    await setGoal({ month, value: data.value });
    onOpenChange(false);
  }

  async function handleRemoveGoal() {
    await removeGoal(month);
    onOpenChange(false);
  }

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <G.Overlay />
        <G.Content>
          <Dialog.Title>Meta de vendas</Dialog.Title>
          <G.Month>{formatMonth(month)}</G.Month>

          <G.CloseModalButton title="fechar modal">
            <X size={20} />
          </G.CloseModalButton>

          <form onSubmit={handleSubmit(handleSubmitGoal)}>
            <input
              type="number"
              step="0.01"
              min="0.01"
              placeholder="Valor da meta (R$)"
              id="goal-value"
              required
              {...register("value", { valueAsNumber: true })}
            />

            <button type="submit" disabled={isSubmitting}>
              Salvar meta
            </button>

            {currentGoal && (
              <G.RemoveGoalButton type="button" onClick={handleRemoveGoal}>
                Remover meta
              </G.RemoveGoalButton>
            )}
          </form>
        </G.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
