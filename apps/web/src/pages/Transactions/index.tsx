import { useState } from "react";
import { PencilSimple, Trash } from "phosphor-react";
import { Header } from "../../components/Header";
import { Summary } from "../../components/Summary";
import { NewTransactionModal } from "../../components/NewTransactionModal";
import { MonthSelector } from "../../components/MonthSelector";
import { GoalCard } from "../../components/GoalCard";
import { SearchForm } from "./components/SearchForm";
import { TypeFilter } from "./components/TypeFilter";
import { SortFilter } from "./components/SortFilter";
import { MonthlyComparison } from "./components/MonthlyComparison";
import { PaymentOverview } from "./components/PaymentOverview";
import { PaymentBadge } from "../../components/PaymentBadge";
import { formatDate, formatPrice } from "../../utils/formatter";
import { Transaction } from "../../services/transactions";
import { useTransactions } from "../../hooks/useTransactions";
import { useDeleteTransaction } from "../../hooks/useTransactionMutations";
import { usePaymentStatus } from "../../hooks/usePaymentStatus";

import * as T from "./styles";

export function Transactions() {
  const { data: transactions = [] } = useTransactions();

  const { mutate: removeTransaction } = useDeleteTransaction();

  const { data: paymentOverview } = usePaymentStatus();

  const [modalOpen, setModalOpen] = useState(false);
  const [transactionToEdit, setTransactionToEdit] =
    useState<Transaction | null>(null);

  function handleOpenNewTransaction() {
    setTransactionToEdit(null);
    setModalOpen(true);
  }

  function handleOpenEditTransaction(transaction: Transaction) {
    setTransactionToEdit(transaction);
    setModalOpen(true);
  }

  return (
    <div>
      <Header onNewTransaction={handleOpenNewTransaction} />
      <Summary />

      <T.GoalSection>
        <MonthSelector />

        <GoalCard />

        <MonthlyComparison />
      </T.GoalSection>

      <T.TransactionContainer>
        <SearchForm />

        <T.FiltersBar>
          <TypeFilter />

          <SortFilter />
        </T.FiltersBar>

        {paymentOverview && <PaymentOverview overview={paymentOverview} />}

        <T.TableWrapper>
          <T.TransactionTable>
          <tbody>
            {transactions.map(transaction => {
              const { paymentStatus, remaining } = transaction;

              return (
                <tr key={transaction.id}>
                  <td width="50%">{transaction.description}</td>
                  <td>
                    <T.PriceCell>
                      <T.PriceHighlight variant={transaction.type}>
                        {formatPrice(transaction.price)}
                      </T.PriceHighlight>

                      {transaction.type === "outcome" &&
                        paymentStatus &&
                        remaining !== undefined && (
                          <PaymentBadge
                            payment={{ paymentStatus, remaining }}
                          />
                        )}
                    </T.PriceCell>
                  </td>
                  <td>{transaction.category}</td>
                  <td>{formatDate.format(new Date(transaction.created_at))}</td>
                  <td>
                    <T.ActionsContainer>
                      <button
                        type="button"
                        title="editar transação"
                        onClick={() => handleOpenEditTransaction(transaction)}
                      >
                        <PencilSimple size={20} />
                      </button>
                      <button
                        type="button"
                        title="remover transação"
                        onClick={() => removeTransaction(transaction.id)}
                      >
                        <Trash size={20} />
                      </button>
                    </T.ActionsContainer>
                  </td>
                </tr>
              );
            })}
          </tbody>
          </T.TransactionTable>
        </T.TableWrapper>
      </T.TransactionContainer>

      <NewTransactionModal
        open={modalOpen}
        onOpenChange={setModalOpen}
        transaction={transactionToEdit}
      />
    </div>
  );
}
