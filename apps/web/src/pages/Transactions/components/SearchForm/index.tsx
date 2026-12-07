import { useForm } from "react-hook-form";
import { TransactionsContext } from "../../../../contexts/Transactions/TransactionContext";
import { MagnifyingGlass } from "phosphor-react";
import { zodResolver } from "@hookform/resolvers/zod";
import * as zod from "zod";
import * as S from "./styles";
import { useContextSelector } from "use-context-selector";

const searchFormSchema = zod.object({
  query: zod
    .string()
    .refine((value) => value.length === 0 || value.length >= 3),
});

type SearchFormInputs = zod.infer<typeof searchFormSchema>;

export function SearchForm() {
  const {
    handleSubmit,
    register,
    formState: { isSubmitting },
  } = useForm<SearchFormInputs>({
    resolver: zodResolver(searchFormSchema),
  });

  const setQuery = useContextSelector(
    TransactionsContext,
    (ctx) => ctx.setQuery
  );

  function handleSearchTransaction(data: SearchFormInputs) {
    setQuery(data.query);
  }

  return (
    <S.SearchFormContainer onSubmit={handleSubmit(handleSearchTransaction)}>
      <input
        type="text"
        placeholder="Busque uma trasação"
        {...register("query")}
      />

      <button type="submit" disabled={isSubmitting}>
        {!isSubmitting && <MagnifyingGlass size={20} />}
        {isSubmitting ? "Buscando..." : "Buscar"}
      </button>
    </S.SearchFormContainer>
  );
}
