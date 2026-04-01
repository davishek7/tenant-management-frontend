import { useState } from "react";
import { useLoaderData, useNavigate, useLocation } from "react-router-dom";
import type { Tenant } from "../../types/unitTypes";
import { formatDate } from "../../lib/formatter";
import LedgerCard from "../../components/ledger/LedgerCard";
import DocumentsCard from "../../components/tenant/DocumentsCard";
import ConfirmationModal from "../../components/modals/ConfirmationModal";
import { toast } from "react-toastify";
import { api } from "../../lib/axios";
import TenantModal from "../../components/tenant/TenantModal";

export default function TenantDetails() {
  const tenant = useLoaderData() as Tenant;

  const [activeModal, setActiveModal] = useState<string | null>(null);
  const closeModal = () => setActiveModal(null);

  const navigate = useNavigate();
  const location = useLocation();

  const handleBack = () => {
    navigate(location.state?.from || `/tenants/${tenant.id}`);
  };

  const handleVacate = async () => {
    const { data } = await api.patch(`/tenant/${tenant.id}/vacate`);
    toast.info(data.message);
    navigate(`/units/${tenant.unit_id}`);
  };

  return (
    <div className="row justify-content-center">
      <div className="col-xl-8 col-lg-9">
        {/* Header */}
        <div className="d-flex justify-content-between align-items-center mb-4">
          <div>
            <div className="d-flex align-items-center gap-2">
              <h2 className="mb-0">{tenant.name}</h2>

              <span
                className={`badge ${
                  tenant.is_active ? "bg-success" : "bg-secondary"
                }`}
              >
                {tenant.is_active ? "Active" : "Vacated"}
              </span>
            </div>

            <small className="text-muted">Tenant details</small>
          </div>

          <div className="d-flex gap-2">
            <button
              onClick={handleBack}
              className="btn btn-sm btn-outline-primary"
            >
              <i className="fa-solid fa-arrow-left"></i> Back
            </button>

            <button
              onClick={() => setActiveModal("edit-tenant")}
              className="btn btn-warning btn-sm"
            >
              <i className="fa-solid fa-pen-to-square"></i> Edit
            </button>

            {tenant.is_active ? (
              <>
                <button
                  className="btn btn-sm btn-danger"
                  onClick={() => setActiveModal("vacate")}
                >
                  <i className="fa-solid fa-right-from-bracket"></i> Vacate
                </button>

                {activeModal === "vacate" && (
                  <ConfirmationModal
                    item={`tenant "${tenant.name}"`}
                    action="Vacate"
                    actionButtonText="Vacate"
                    isOpen
                    onClose={closeModal}
                    onConfirm={handleVacate}
                  />
                )}
              </>
            ) : (
              <button className="btn btn-success btn-sm">
                <i className="fa-solid fa-hand-holding-dollar"></i> Settle
                Deposit
              </button>
            )}
          </div>
        </div>

        {/* Tenant info card */}
        <div className="card shadow-sm border-0 mb-4">
          <div className="entity-cover">
            <i className="fa-solid fa-user"></i>
          </div>
          <div className="card-body">
            <div className="row">
              {/* Left side */}
              <div className="col-md-6">
                <div className="mb-2">
                  <span className="text-muted">Phone</span>
                  <div>{tenant.phone}</div>
                </div>

                <div>
                  <span className="text-muted">Move-in Date</span>
                  <div>{formatDate(tenant.move_in_date)}</div>
                </div>
              </div>
              {/* Right side (only if vacated) */}
              {!tenant.is_active && tenant.vacated_on && (
                <div className="col-md-6 text-md-end mt-3 mt-md-0">
                  <span className="text-muted">Move-out Date</span>
                  <div className="text-danger fw-semibold">
                    {formatDate(tenant.vacated_on)}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Navigation cards */}
        <div className="row justify-content-center">
          <div className="col-md-6">
            <LedgerCard tenantId={tenant.id} />
          </div>

          <div className="col-md-6">
            <DocumentsCard tenantId={tenant.id} />
          </div>
        </div>

        {activeModal === "edit-tenant" && (
          <TenantModal isOpen onClose={closeModal} tenant={tenant} />
        )}
      </div>
    </div>
  );
}
