import type { Expense } from "../../types/expenseTypes";
import { formatDate, formatMoney } from "../../lib/formatter";

export const getExpenseColumns = (
  onEdit?: (expense: Expense) => void,
  options?: { hideProperty?: boolean },
) => {
  const cols = [
    {
      header: "Title",
      accessor: (t: Expense) => <strong>{t.title}</strong>,
    },
    {
      header: "Amount",
      accessor: (t: Expense) => <strong>₹{`${formatMoney(t.amount)}`}</strong>,
    },
    !options?.hideProperty && {
      header: "Property",
      accessor: (t: Expense) => t.property_name ?? "-",
    },
    {
      header: "Expense Date",
      accessor: (t: Expense) => formatDate(t.expense_date),
    },
    {
      header: "Remarks",
      accessor: (t: Expense) => t.remarks,
    },
    {
      header: "Action",
      accessor: (t: Expense) => (
        <button className="btn btn-sm btn-outline-info" onClick={() => onEdit!(t)}>
          <i className="fa-solid fa-pen-to-square"></i> Edit
        </button>
      ),
      className: "text-end",
    },
  ];

  return cols.filter(Boolean);
};
