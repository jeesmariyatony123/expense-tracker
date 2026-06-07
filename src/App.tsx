import Header from "./components/Header";
import ExpenseForm from "./components/ExpenseForm";
import ExpenseList from "./components/ExpenseList";
import type { Expense } from "./types/expense";
import { useState } from "react";
import ExpenseFilter from "./components/ExpenseFilter";

export default function App() {
  const [expenses, setExpenses] = useState<Expense[]>([]);

  const [selectedCategory, setSelectedCategory] = useState("All");

  const addExpense = (expenseData: Omit<Expense, "id">) => {
    const newExpense: Expense = {
      id: Date.now(),
      ...expenseData,
    };

    setExpenses((prevExpenses) => [...prevExpenses, newExpense]);
  };

  const deleteExpense = (id: number) => {
    setExpenses((prevExpenses) =>
      prevExpenses.filter((expense) => expense.id !== id),
    );
  };

  const filteredExpenses =
    selectedCategory === "All"
      ? expenses
      : expenses.filter((expense) => expense.category === selectedCategory);

  const totalExpense = filteredExpenses.reduce(
    (total, expense) => total + expense.amount,
    0,
  );

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center py-10">
      <div className="bg-white shadow-lg rounded-2xl p-8 w-full max-w-xl">
        <Header />

        <ExpenseForm onAddExpense={addExpense} />

        <ExpenseFilter
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
        />
        <ExpenseList
          expenses={filteredExpenses}
          totalExpense={totalExpense}
          onDeleteExpense={deleteExpense}
        />
      </div>
    </div>
  );
}
