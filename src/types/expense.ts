// export interface Expense {
//   id: number;
//   title: string;
//   amount: number;
//   category: string;
// }

export type Category =
  | "Food"
  | "Transport"
  | "Entertainment"
  | "Shopping"
  | "Medical";

export interface Expense {
  id: number;
  title: string;
  amount: number;
  category: Category;
}