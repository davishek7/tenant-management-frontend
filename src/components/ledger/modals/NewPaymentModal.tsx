import { useEffect } from "react";
import { useFetcher } from "react-router-dom";
import { PAYMENT_MODE_OPTIONS } from "../../../types/ledgerEnums";
import Modal from "../../ui/Modal";

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export default function NewPaymentModal({ isOpen, onClose }: Props) {
  const fetcher = useFetcher();

  useEffect(() => {
    if (fetcher.data?.ok === "add-payment") {
      onClose();
    }
  }, [fetcher.data, onClose]);

  return (
    <Modal isOpen={isOpen} title="Add New Payment" onClose={onClose} closeOnBackdrop={false}>
      <fetcher.Form method="post">
        <input type="hidden" name="intent" value="add-payment" />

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

        <div className="mb-3">
          <label className="form-label">Payment Mode</label>
          <select name="payment_mode" className="form-select">
            {PAYMENT_MODE_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        <div className="mb-3">
          <label className="form-label">Paid On</label>
          <input type="date" name="paid_on" className="form-control" required />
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
