import ExpenseItem from "./ExpenseItem";
import type { Expense } from "../types/expense";

interface ExpenseListProps {
  expenses: Expense[];
  totalExpense: number;
  onDeleteExpense: (id: number) => void;
}

export default function ExpenseList({
  expenses,
  totalExpense,
  onDeleteExpense,
}: ExpenseListProps) {
  return (
    <div>

      <div className="mt-6 text-center text-lg font-semibold">
        Total Expense : ₹{totalExpense}
      </div>

      {expenses.length === 0 ? (
        <p className="text-center text-gray-500 py-4">No expenses found.</p>
      ) : (
        expenses.map((expense) => (
          <ExpenseItem
            key={expense.id}
            expense={expense}
            onDeleteExpense={onDeleteExpense}
          />
        ))
      )}
    </div>
  );
}
