import type { Expense } from "../types/expense";

interface ExpenseItemProps {
  expense: Expense;
  onDeleteExpense: (id: number) => void;
}

export default function ExpenseItem({
  expense,
  onDeleteExpense,
}: ExpenseItemProps) {
  return (
    <div className="flex justify-between items-center bg-gray-50 p-4 rounded-lg mb-3">
      <div>
        <h3 className="font-semibold">{expense.title}</h3>

        <p className="text-sm text-gray-500">{expense.category}</p>
      </div>

      <div className="flex items-center gap-3">
        <span className="font-bold text-red-500">₹{expense.amount}</span>

        <button className="bg-yellow-500 text-white px-3 py-1 rounded-md hover:bg-yellow-600">
          Edit
        </button>

        <button
          onClick={() => onDeleteExpense(expense.id)}
          className="bg-red-500 text-white px-3 py-1 rounded-md hover:bg-red-600"
        >
          Delete
        </button>
      </div>
    </div>
  );
}
