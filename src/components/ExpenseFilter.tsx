interface ExpenseFilterProps {
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
}

export default function ExpenseFilter({
  selectedCategory,
  onCategoryChange,
}: ExpenseFilterProps) {
  return (
    <div className="mb-4">
      <select
        value={selectedCategory}
        onChange={(e) => onCategoryChange(e.target.value)}
        className="border px-4 py-2 rounded-lg"
      >
        <option value="All">All</option>

        <option value="Food">Food</option>

        <option value="Transport">Transport</option>

        <option value="Entertainment">Entertainment</option>

        <option value="Shopping">Shopping</option>

        <option value="Medical">Medical</option>
      </select>
    </div>
  );
}
