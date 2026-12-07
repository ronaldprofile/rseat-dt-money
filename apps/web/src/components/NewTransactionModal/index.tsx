import { useEffect } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowCircleDown, ArrowCircleUp, X } from "phosphor-react";
import {
  useCreateTransaction,
  useUpdateTransaction,
} from "../../hooks/useTransactionMutations";
import { Transaction } from "../../services/transactions";
import { CATEGORIES } from "../../constants/categories";
import * as Dialog from "@radix-ui/react-dialog";
import * as zod from "zod";
import * as N from "./styles";

interface NewTransactionModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  transaction?: Transaction | null;
}

const newTransactionFormSchema = zod.object({
  price: zod.number(),
  description: zod.string(),
  category: zod.enum(CATEGORIES),
  type: zod.enum(["income", "outcome"]),
});

type NewTransactionFormInputs = zod.infer<typeof newTransactionFormSchema>;

export function NewTransactionModal({
  open,
  onOpenChange,
  transaction = null,
}: NewTransactionModalProps) {
  const {
    handleSubmit,
    register,
    formState: { isSubmitting },
    reset,
    control,
  } = useForm<NewTransactionFormInputs>({
    resolver: zodResolver(newTransactionFormSchema),
    defaultValues: {
      type: "income",
    },
  });

  const { mutateAsync: createTransaction } = useCreateTransaction();

  const { mutateAsync: updateTransaction } = useUpdateTransaction();

  useEffect(() => {
    if (!open) {
      return;
    }

    reset(transaction ?? { type: "income" });
  }, [open, transaction, reset]);

  async function handleSubmitTransaction(data: NewTransactionFormInputs) {
    const { description, category, price, type } = data;

    if (transaction) {
      await updateTransaction({
        id: transaction.id,
        data: { description, category, price, type },
      });
    } else {
      await createTransaction({
        description,
        category,
        price,
        type,
      });
    }

    onOpenChange(false);
  }

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <N.Overlay />
        <N.Content>
          <Dialog.Title>
            {transaction ? "Editar transação" : "Nova transação"}
          </Dialog.Title>
          <N.CloseModalButton title="fechar modal">
            <X size={20} />
          </N.CloseModalButton>

          <form onSubmit={handleSubmit(handleSubmitTransaction)}>
            <input
              type="text"
              placeholder="Descrição"
              id="description"
              {...register("description")}
            />

            <input
              type="number"
              step="0.01"
              placeholder="Preço"
              id="price"
              {...register("price", { valueAsNumber: true })}
            />

            <select
              id="category"
              defaultValue=""
              required
              {...register("category")}
            >
              <option value="" disabled>
                Selecione a categoria
              </option>
              {CATEGORIES.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>

            <Controller
              name="type"
              control={control}
              render={({ field }) => {
                return (
                  <N.TransactionType
                    onValueChange={field.onChange}
                    value={field.value}
                  >
                    <N.TransactionTypeButton
                      type="button"
                      variant="income"
                      value="income"
                    >
                      <ArrowCircleUp size={24} />
                      Entrada
                    </N.TransactionTypeButton>
                    <N.TransactionTypeButton
                      type="button"
                      variant="outcome"
                      value="outcome"
                    >
                      <ArrowCircleDown size={24} />
                      Saída
                    </N.TransactionTypeButton>
                  </N.TransactionType>
                );
              }}
            />

            <button type="submit" disabled={isSubmitting}>
              {transaction ? "Salvar" : "Cadastrar"}
            </button>
          </form>
        </N.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
