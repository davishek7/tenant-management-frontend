export interface ExpensePayload {
  title: string;
  amount: string;
  expense_date: string;
  remarks: string;
}

export interface Expense extends ExpensePayload {
  id: string;
  property_name: string;
}
