import { useState } from "react";
import type { Category, Expense } from "../types/expense";

interface ExpenseFormProps {
  onAddExpense: (expense: Omit<Expense, "id">) => void;
}

interface FormData {
  title: string;
  amount: string;
  category: Category;
}

export default function ExpenseForm({ onAddExpense }: ExpenseFormProps) {
  const [formData, setFormData] = useState<FormData>({
    title: "",
    amount: "",
    category: "Food",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = () => {
    const title = formData.title.trim();

    if (!title) return;

    if (!formData.amount) return;

    onAddExpense({
      title,
      amount: Number(formData.amount),
      category: formData.category,
    });

    setFormData({
      title: "",
      amount: "",
      category: "Food",
    });
  };

  return (
    <div className="space-y-4 mb-6">
      <input
        type="text"
        name="title"
        placeholder="Expense Title"
        value={formData.title}
        onChange={handleChange}
        className="w-full border border-gray-300 rounded-lg px-4 py-3"
      />

      <input
        type="number"
        name="amount"
        placeholder="Amount"
        value={formData.amount}
        onChange={handleChange}
        className="w-full border border-gray-300 rounded-lg px-4 py-3"
      />

      <select
        name="category"
        value={formData.category}
        onChange={handleChange}
        className="w-full border border-gray-300 rounded-lg px-4 py-3"
      >
        <option value="Food">Food</option>
        <option value="Transport">Transport</option>
        <option value="Entertainment">Entertainment</option>
        <option value="Shopping">Shopping</option>
        <option value="Medical">Medical</option>
      </select>

      <button
        onClick={handleSubmit}
        className="bg-green-500 text-white px-6 py-3 rounded-lg hover:bg-green-600"
      >
        Add Expense
      </button>
    </div>
  );
}
