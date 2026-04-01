import { useState } from "react";
import { useLoaderData, Link, useLocation } from "react-router-dom";
import type { Property, Unit } from "../../types/propertyTypes";
import type { Expense } from "../../types/expenseTypes";
import UnitCard from "../../components/unit/UnitCard";
import Stat from "../../components/ui/Stat";
import { api } from "../../lib/axios";
import { useNavigate } from "react-router-dom";
import ConfirmationModal from "../../components/modals/ConfirmationModal";
import PropertyModal from "../../components/property/PropertyModal";
import UnitModal from "../../components/unit/UnitModal";
import { toast } from "react-toastify";
import AddNewButton from "../../components/ui/AddNewButton";
import DataTable from "../../components/ui/DataTable";
import { getExpenseColumns } from "../../config/tables/expensesColumns";
import ExpenseModal from "../../components/expense/ExpenseModal";

export default function PropertyDetailsPage() {
  const navigate = useNavigate();

  type LoaderData = {
    property: Property;
    units: Unit[];
    expenses: Expense[];
  };
  const { property, units, expenses } = useLoaderData() as LoaderData;

  const [selectedExpense, setSelectedExpense] = useState<Expense | null>(null);
  const [activeModal, setActiveModal] = useState<string | null>(null);
  const closeModal = () => setActiveModal(null);

  const expenseColumns = getExpenseColumns(
    (expense) => {
      setSelectedExpense(expense);
      setActiveModal("edit-expense");
    },
    {
      hideProperty: true,
    },
  );

  const handleDelete = async () => {
    const { data } = await api.delete(`/property/${property.id}`);
    toast.success(data.message);
    navigate("/properties");
  };

  return (
    <>
      {/* Header */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="mb-0">{property.name}</h2>
          <small className="text-muted">{property.address}</small>
        </div>

        <div className="d-flex gap-2">
          <Link to="/properties" className="btn btn-sm btn-outline-primary">
            <i className="fa-solid fa-arrow-left"></i> Back
          </Link>

          <button
            onClick={() => setActiveModal("edit-property")}
            className="btn btn-sm btn-warning"
          >
            <i className="fa-solid fa-pen-to-square"></i> Edit
          </button>

          <button
            className="btn btn-sm btn-danger"
            onClick={() => setActiveModal("delete")}
          >
            <i className="fa-solid fa-trash"></i> Delete
          </button>
          {activeModal === "edit-property" && (
            <PropertyModal
              property={property}
              isOpen={activeModal === "edit-property"}
              onClose={closeModal}
            />
          )}
          {activeModal === "delete" && (
            <ConfirmationModal
              item={`property "${property.name}"`}
              action="Delete"
              actionButtonText="Delete"
              isOpen={activeModal === "delete"}
              onClose={closeModal}
              onConfirm={handleDelete}
            />
          )}
        </div>
      </div>

      {/* Stats */}
      <div className="row g-3 mb-4">
        <Stat label="Total Units" value={property.unit_count} />
        <Stat label="Occupied" value={property.occupied} />
        <Stat label="Vacant" value={property.vacant} />
        <Stat label="Monthly Rent" value={`₹${property.total_rent}`} />
      </div>

      {/* Units grid */}
      <div className="row g-4">
        {/* Add Unit Card */}
        <div className="col-12 col-sm-6 col-lg-4 col-xl-3">
          <AddNewButton
            title="Add Unit"
            onClick={() => setActiveModal("add-unit")}
          />
        </div>

        {units.map((unit) => (
          <UnitCard key={unit.id} unit={unit} />
        ))}

        {units.length === 0 && (
          <div className="text-center py-5">
            <p>No units added yet</p>
          </div>
        )}
      </div>

      <div className="mt-5">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h5 className="mb-0">Expenses ({property.expense_count})</h5>

          <button
            className="btn btn-sm btn-success"
            onClick={() => setActiveModal("add-expense")}
          >
            <i className="fa-solid fa-plus"></i> Add Expense
          </button>
        </div>
        <DataTable
          columns={expenseColumns}
          data={expenses}
          emptyText="No expenses found"
        />

        <div className="mt-3 d-flex justify-content-end">
          <Link
            to={`/expenses?property_id=${property.id}`}
            className="text-muted small fw-medium text-decoration-none"
          >
            View all <i className="fa-solid fa-arrow-right-long"></i>
          </Link>
        </div>
      </div>
      {activeModal === "add-unit" && <UnitModal isOpen onClose={closeModal} />}
      {activeModal === "add-expense" && (
        <ExpenseModal isOpen onClose={closeModal} propertyId={property.id} />
      )}
      {activeModal === "edit-expense" && selectedExpense && (
        <ExpenseModal isOpen onClose={closeModal} expense={selectedExpense} propertyId={property.id} />
      )}
    </>
  );
}
