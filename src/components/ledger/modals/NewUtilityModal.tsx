import { useFetcher } from "react-router-dom";
import { UTILITY_TYPE_OPTIONS } from "../../../types/ledgerEnums";
import Modal from "../../ui/Modal";
import { useEffect } from "react";

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export default function NewUtilityModal({ isOpen, onClose }: Props) {
  const fetcher = useFetcher();

  useEffect(() => {
    if (fetcher.data?.ok === "add-utility") {
      onClose();
    }
  }, [fetcher.data, onClose]);

  return (
    <Modal isOpen={isOpen} title="Add New Utility Bill" onClose={onClose} closeOnBackdrop={false}>
      <fetcher.Form method="post">
        <input type="hidden" name="intent" value="add-utility" />
        <div className="mb-3">
          <label className="form-label">Utility Bill Type</label>
          <select name="utility_type" className="form-select">
            {UTILITY_TYPE_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        <div className="mb-3">
          <label className="form-label">Period</label>
          <input type="date" name="period" className="form-control" required />
        </div>

        <div className="mb-3">
          <label className="form-label">Amount</label>
          <input
            name="amount"
            type="text"
            className="form-control"
            placeholder="5000"
            required
          />
        </div>

        <div className="d-flex justify-content-end">
          <button className="btn btn-sm btn-outline-secondary me-2" onClick={onClose}>
            Cancel
          </button>
          <button type="submit" className="btn btn-sm btn-primary">
            {fetcher.state === "submitting" ? "Saving..." : "Save"}
          </button>
        </div>
      </fetcher.Form>
    </Modal>
  );
}
