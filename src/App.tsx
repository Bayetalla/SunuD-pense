/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ActionFooter } from './components/ActionFooter';
import { BudgetModal } from './components/BudgetModal';
import { BudgetSummaryCard } from './components/BudgetSummaryCard';
import { ConfirmDialog } from './components/ConfirmDialog';
import { ExpenseForm } from './components/ExpenseForm';
import { ExpenseList } from './components/ExpenseList';
import { Header } from './components/Header';
import { OfflineBanner } from './components/OfflineBanner';
import { Toast } from './components/Toast';
import { useBudgetStore, type NewExpenseInput } from './hooks/useBudgetStore';
import type { Expense, FilterCategory } from './types/expense';
import { formatFCFA, formatMonthYearFR } from './utils/format';

export default function App() {
  const {
    state,
    totalSpent,
    remaining,
    percentUsed,
    totalsByCategory,
    sortedExpenses,
    nextMonthKey,
    setBudget,
    addExpense,
    deleteExpense,
    startNewMonth,
  } = useBudgetStore();

  const [selectedCategory, setSelectedCategory] = useState<FilterCategory>('all');
  const [isBudgetModalOpen, setIsBudgetModalOpen] = useState(false);
  const [pendingDelete, setPendingDelete] = useState<Expense | null>(null);
  const [isNewMonthConfirmOpen, setIsNewMonthConfirmOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const toastTimerRef = useRef<number | null>(null);
  const expenseLabelInputRef = useRef<HTMLInputElement | null>(null);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
      toastTimerRef.current = null;
    }, 2500);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const filteredExpenses = useMemo(() => {
    if (selectedCategory === 'all') return sortedExpenses;
    return sortedExpenses.filter((item) => item.category === selectedCategory);
  }, [sortedExpenses, selectedCategory]);

  const handleAddExpense = useCallback(
    (input: NewExpenseInput) => {
      addExpense(input);
      if (selectedCategory !== 'all' && selectedCategory !== input.category) {
        setSelectedCategory('all');
      }
      showToast('Dépense ajoutée');
    },
    [addExpense, selectedCategory, showToast]
  );

  const handleSaveBudget = useCallback(
    (amount: number) => {
      setBudget(amount);
      showToast('Budget mis à jour');
    },
    [setBudget, showToast]
  );

  const handleConfirmDelete = () => {
    if (!pendingDelete) return;
    deleteExpense(pendingDelete.id);
    setPendingDelete(null);
    showToast('Dépense supprimée');
  };

  const handleConfirmNewMonth = () => {
    startNewMonth();
    setSelectedCategory('all');
    setIsNewMonthConfirmOpen(false);
    showToast('Nouveau mois démarré');
  };

  const handleFocusAdd = useCallback(() => {
    const el = expenseLabelInputRef.current;
    if (!el) return;
    el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    el.focus();
  }, []);

  const nextMonthLabel = formatMonthYearFR(nextMonthKey);

  return (
    <div className="min-h-screen bg-[#F6F7F6] text-[#111815]">
      <Header
        currentMonth={state.currentMonth}
        hasBudget={state.budget > 0}
        onEditBudget={() => setIsBudgetModalOpen(true)}
      />
      <OfflineBanner />

      <main className="mx-auto max-w-5xl px-4 py-5 sm:px-6 sm:py-8">
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-start lg:gap-6">
          <div className="space-y-5 lg:col-span-5">
            <BudgetSummaryCard
              budget={state.budget}
              totalSpent={totalSpent}
              remaining={remaining}
              percentUsed={percentUsed}
              currentMonth={state.currentMonth}
              onEditBudget={() => setIsBudgetModalOpen(true)}
            />

            <ExpenseForm
              onAddExpense={handleAddExpense}
              labelInputRef={expenseLabelInputRef}
            />
          </div>

          <div className="space-y-5 lg:col-span-7">
            <ExpenseList
              expenses={filteredExpenses}
              allExpensesCount={state.expenses.length}
              selectedCategory={selectedCategory}
              onSelectCategory={setSelectedCategory}
              totalSpent={totalSpent}
              totalsByCategory={totalsByCategory}
              onRequestDelete={(expense) => setPendingDelete(expense)}
              onFocusAdd={handleFocusAdd}
            />

            <ActionFooter
              state={state}
              onRequestNewMonth={() => setIsNewMonthConfirmOpen(true)}
            />
          </div>
        </div>
      </main>

      <BudgetModal
        isOpen={isBudgetModalOpen}
        currentBudget={state.budget}
        currentMonth={state.currentMonth}
        onSave={handleSaveBudget}
        onClose={() => setIsBudgetModalOpen(false)}
      />

      <ConfirmDialog
        isOpen={pendingDelete !== null}
        title="Supprimer cette dépense ?"
        description="Cette opération sera retirée définitivement de vos dépenses du mois."
        itemSummary={
          pendingDelete
            ? {
                label: pendingDelete.label,
                amount: formatFCFA(pendingDelete.amount),
              }
            : undefined
        }
        confirmLabel="Supprimer"
        variant="danger"
        icon="trash"
        onConfirm={handleConfirmDelete}
        onCancel={() => setPendingDelete(null)}
      />

      <ConfirmDialog
        isOpen={isNewMonthConfirmOpen}
        title={`Démarrer ${nextMonthLabel} ?`}
        description={`Toutes les dépenses actuelles (${state.expenses.length}) seront effacées. Votre budget de ${formatFCFA(state.budget)} sera conservé et restera modifiable.`}
        confirmLabel="Démarrer le nouveau mois"
        variant="primary"
        icon="warning"
        onConfirm={handleConfirmNewMonth}
        onCancel={() => setIsNewMonthConfirmOpen(false)}
      />

      <Toast message={toastMessage} />
    </div>
  );
}
