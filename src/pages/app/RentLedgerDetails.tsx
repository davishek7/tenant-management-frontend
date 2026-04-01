import { useState } from "react";
import type { RentLedgerDetails } from "../../types/ledgerTypes";
import type { Tenant } from "../../types/unitTypes";
import {
  useLoaderData,
  useLocation,
  useNavigate,
} from "react-router-dom";
import DataTable from "../../components/ui/DataTable";
import LedgerEntryDetailsOffcanvas from "../../components/ledger/LedgerEntryDetailsOffcanvas";
import NewPaymentModal from "../../components/ledger/modals/NewPaymentModal";
import NewAdjustmentModal from "../../components/ledger/modals/NewAdjustmentModal";
import NewUtilityModal from "../../components/ledger/modals/NewUtilityModal";
import { getLedgerDetailsColumns } from "../../config/tables/ledgerDetailsColumns";


export default function RentLedgerDetails() {
  type LoaderData = {
    tenant: Tenant;
    ledgerEntries: RentLedgerDetails[];
  };
  const { tenant, ledgerEntries } = useLoaderData() as LoaderData;

  const [selectedEntry, setSelectedEntry] = useState<RentLedgerDetails | null>(
    null,
  );

  const [activeModal, setActiveModal] = useState<string | null>(null);
  const closeModal = () => setActiveModal(null);

  const location = useLocation();
  const navigate = useNavigate();

  const handleBack = () => {
    navigate(location.state?.from || `/tenants/${tenant.id}`);
  };

  const columns = getLedgerDetailsColumns(setSelectedEntry)

  return (
    <>
      {/* Header */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        {/* Left: Title */}
        <div>
          <h2 className="mb-0">Ledger - {tenant.name}</h2>
          <small className="text-muted">Unit - {tenant.unit_name}</small>
        </div>

        {/* Right: Buttons */}
        <div className="d-flex align-items-center gap-2">
          {/* Back button */}
          <button onClick={handleBack} className="btn btn-sm btn-outline-primary">
            <i className="fa-solid fa-arrow-left me-2"></i> Back
          </button>

          {/* Dropdown */}
          <div className="dropdown">
            <button
              className="btn btn-sm btn-success dropdown-toggle"
              data-bs-toggle="dropdown"
            >
              Add Entry
            </button>

            <ul className="dropdown-menu dropdown-menu-end">
              <li>
                <button
                  className="dropdown-item"
                  onClick={() => setActiveModal("add-payment")}
                >
                  Add Payment
                </button>
              </li>
              <li>
                <button
                  className="dropdown-item"
                  onClick={() => setActiveModal("add-utility")}
                >
                  Add Utility
                </button>
              </li>
              <li>
                <button
                  className="dropdown-item"
                  onClick={() => setActiveModal("add-adjustment")}
                >
                  Add Adjustment
                </button>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <DataTable
        columns={columns}
        data={ledgerEntries}
        emptyText="No ledger records found"
      />

      <LedgerEntryDetailsOffcanvas
        entry={selectedEntry}
        onClose={() => setSelectedEntry(null)}
      />

      {activeModal === "add-payment" && (
        <NewPaymentModal isOpen onClose={closeModal} />
      )}

      {activeModal === "add-adjustment" && (
        <NewAdjustmentModal isOpen onClose={closeModal} />
      )}

      {activeModal === "add-utility" && (
        <NewUtilityModal isOpen onClose={closeModal} />
      )}
    </>
  );
}
