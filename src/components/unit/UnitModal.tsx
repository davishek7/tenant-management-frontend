import { useEffect } from "react";
import { useFetcher } from "react-router-dom";
import Modal from "../ui/Modal";
import type { UnitDetails } from "../../types/unitTypes";

interface Props {
  isOpen: boolean;
  onClose: () => void;
  unit?: UnitDetails;
}

export default function UnitModal({ isOpen, onClose, unit }: Props) {
  const fetcher = useFetcher();
  const isEdit = !!unit;

  useEffect(() => {
    if (fetcher.data?.ok) {
      onClose();
    }
  }, [fetcher.data, onClose]);

  return (
    <Modal
      isOpen={isOpen}
      title={isEdit ? "Edit Unit" : "Add New Unit"}
      onClose={onClose}
      closeOnBackdrop={false}
    >
      <fetcher.Form method="post">
        <input
          type="hidden"
          name="intent"
          value={isEdit ? "edit-unit" : "add-unit"}
        />
        <div className="mb-3">
          <label className="form-label">Unit Number</label>
          <input
            name="unit_number"
            type="text"
            className="form-control"
            placeholder="Room No 1"
            defaultValue={unit?.unit_number || ""}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Monthly Rent</label>
          <input
            name="monthly_rent"
            type="text"
            className="form-control"
            placeholder="3000"
            defaultValue={unit?.monthly_rent || ""}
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
