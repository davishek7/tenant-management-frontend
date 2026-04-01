import { useEffect } from "react";
import { useFetcher } from "react-router-dom";
import Modal from "../ui/Modal";
import type { Tenant } from "../../types/unitTypes";

interface Props {
  isOpen: boolean;
  onClose: () => void;
  tenant?: Tenant;
}

export default function TenantModal({ isOpen, onClose, tenant }: Props) {
  const fetcher = useFetcher();
  const isEdit = !!tenant;

  useEffect(() => {
    if (fetcher.data?.ok) {
      onClose();
    }
  }, [fetcher.data, onClose]);

  return (
    <Modal
      isOpen={isOpen}
      title={isEdit ? "Edit Tenant" : "Add New Tenant"}
      onClose={onClose}
      closeOnBackdrop={false}
    >
      <fetcher.Form method="post">
        <input
          type="hidden"
          name="intent"
          value={isEdit ? "edit-tenant" : "add-tenant"}
        />
        <div className="mb-3">
          <label className="form-label">Name</label>
          <input
            name="name"
            type="text"
            className="form-control"
            placeholder="Avishek Das"
            defaultValue={tenant?.name || ""}
            required
          />
        </div>
        <div className="mb-3">
          <label className="form-label">Phone</label>
          <input
            name="phone"
            type="text"
            className="form-control"
            placeholder="9876543210"
            defaultValue={tenant?.phone || ""}
            required
          />
        </div>
        <div className="mb-3">
          <label className="form-label">Move in date</label>
          <input
            name="move_in_date"
            type="date"
            className="form-control"
            defaultValue={tenant?.move_in_date.split("T")[0] || ""}
            required
          />
        </div>
        <div className="mb-3">
          <label className="form-label">Deposit Amount</label>
          <input
            name="deposit_amount"
            type="text"
            className="form-control"
            placeholder="5000"
            defaultValue={tenant?.deposit_amount || ""}
            required
          />
        </div>

        <div className="d-flex justify-content-end">
          <button className="btn btn-sm btn-outline-secondary me-2" onClick={onClose}>
            Cancel
          </button>
          <button type="submit" className="btn btn-sm btn-primary">
            {fetcher.state === "submitting" ? "Submitting..." : "Submit"}
          </button>
        </div>
      </fetcher.Form>
    </Modal>
  );
}
