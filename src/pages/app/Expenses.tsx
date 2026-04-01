import DataTable from "../../components/ui/DataTable";
import type { Property } from "../../types/propertyTypes";
import type { Expense } from "../../types/expenseTypes";
import { useLoaderData, useSearchParams } from "react-router-dom";
import { getExpenseColumns } from "../../config/tables/expensesColumns";
import { useState } from "react";
import ExpenseModal from "../../components/expense/ExpenseModal";

export default function Expenses() {
  type LoaderData = {
    properties: Property[];
    expenses: Expense[];
    selectedPropertyId: string;
  };

  const { properties, expenses, selectedPropertyId } =
    useLoaderData() as LoaderData;

  const [selectedExpense, setSelectedExpense] = useState<Expense | null>(null);
  const [activeModal, setActiveModal] = useState<string | null>(null);
  const closeModal = () => setActiveModal(null);

  const [searchParams, setSearchParams] = useSearchParams();

  // const location = useLocation();
  const expenseColumns = getExpenseColumns((expense) => {
    setSelectedExpense(expense);
    setActiveModal("edit-expense");
  });

  const propertyOptions = properties.map((property) => ({
    value: property.id,
    label: property.name,
  }));

  const handleFilterChange = (value: string) => {
    if (value) {
      setSearchParams({ property_id: value });
    } else {
      setSearchParams({});
    }
  };

  return (
    <>
      {/* Header */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="mb-0">Expenses</h2>
        <div className="d-flex gap-2">
          {/* Property filter */}
          <select
            className="form-select form-select-sm"
            style={{ width: "160px" }}
            value={selectedPropertyId}
            onChange={(e) => handleFilterChange(e.target.value)}
          >
            <option value="">All Properties</option>
            {propertyOptions.map((p) => (
              <option key={p.value} value={p.value}>
                {p.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <DataTable
        columns={expenseColumns}
        data={expenses}
        emptyText="No expenses found"
      />
      {activeModal === "edit-expense" && selectedExpense && (
        <ExpenseModal isOpen onClose={closeModal} expense={selectedExpense} />
      )}
    </>
  );
}
