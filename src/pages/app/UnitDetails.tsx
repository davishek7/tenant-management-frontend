import { useState } from "react";
import { useLoaderData, Link, useNavigate } from "react-router-dom";
import type { UnitDetails, Tenant } from "../../types/unitTypes";
import { formatMoney } from "../../lib/formatter";
import UnitSummaryCard from "../../components/unit/UnitSummaryCard";
import TenantSummaryCard from "../../components/tenant/TenantSummaryCard";
import ConfirmationModal from "../../components/modals/ConfirmationModal";
import { api } from "../../lib/axios";
import { toast } from "react-toastify";
import UnitModal from "../../components/unit/UnitModal";
import TenantModal from "../../components/tenant/TenantModal";
import AddNewButton from "../../components/ui/AddNewButton";

export default function UnitDetails() {
  type LoaderData = {
    unit: UnitDetails;
    tenant: Tenant | null;
  };
  const { unit, tenant } = useLoaderData() as LoaderData;
  const navigate = useNavigate();
  const propertyId = unit.property_id;

  const handleDelete = async () => {
    const { data } = await api.delete(`/unit/${unit.id}`);
    toast.success(data.message);
    navigate(`/properties/${propertyId}`);
  };

  const [activeModal, setActiveModal] = useState<string | null>(null);

  const closeModal = () => setActiveModal(null);

  return (
    <div>
      {/* Header */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <div className="d-flex align-items-center gap-2">
            <h2 className="mb-0">Unit {unit.unit_number}</h2>

            <span
              className={`badge ${
                unit.is_occupied ? "bg-success" : "bg-secondary"
              }`}
            >
              {unit.is_occupied ? "Occupied" : "Vacant"}
            </span>
          </div>

          <small className="text-muted">
            Monthly Rent: ₹{formatMoney(unit.monthly_rent)}
          </small>
        </div>

        <div className="d-flex gap-2">
          <Link
            to={`/properties/${propertyId}`}
            className="btn btn-sm btn-outline-primary"
          >
            <i className="fa-solid fa-arrow-left"></i> Back
          </Link>
          <button
            onClick={() => setActiveModal("edit-unit")}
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
          {activeModal === "delete" && (
            <ConfirmationModal
              action="Delete"
              actionButtonText="Delete"
              item={`unit "${unit.unit_number}"`}
              isOpen={activeModal === "delete"}
              onClose={closeModal}
              onConfirm={handleDelete}
            />
          )}
          {activeModal === "edit-unit" && (
            <UnitModal unit={unit} isOpen onClose={closeModal} />
          )}
        </div>
      </div>

      {/* Main Grid */}
      <div className="row g-4">
        <div className="col-lg-6">
          <UnitSummaryCard unit={unit} />
        </div>

        <div className="col-lg-6">
          {tenant ? (
            <TenantSummaryCard tenant={tenant} />
          ) : (
            <AddNewButton
              title="Add Tenant"
              onClick={() => setActiveModal("add-tenant")}
            />
          )}
          {activeModal === "add-tenant" && (
            <TenantModal isOpen onClose={closeModal} />
          )}
        </div>
      </div>
    </div>
  );
}
