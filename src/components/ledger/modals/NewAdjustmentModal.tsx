import { useFetcher } from "react-router-dom";
import { useEffect, useState } from "react";
import { ADJUSTMENT_REASON_OPTIONS } from "../../../types/ledgerEnums";
import type { AdjustmentReason } from "../../../types/ledgerEnums";
import Modal from "../../ui/Modal";

type Effect = "INCREASE" | "DECREASE";

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export default function NewAdjustmentModal({ isOpen, onClose }: Props) {
  const fetcher = useFetcher();

  const [reason, setReason] = useState<AdjustmentReason>("LATE_FEE");

  const [effect, setEffect] = useState<Effect>("INCREASE");

  const isManualReason = reason === "CORRECTION" || reason === "OTHER";

  // Auto-set effect for non-manual reasons
  function handleReasonChange(e: React.ChangeEvent<HTMLSelectElement>) {
    const selected = e.target.value as AdjustmentReason;
    setReason(selected);

    if (selected === "LATE_FEE") {
      setEffect("INCREASE");
    } else if (selected === "DISCOUNT" || selected === "WAIVER") {
      setEffect("DECREASE");
    }
  }

  useEffect(() => {
    if (fetcher.data?.ok === "add-adjustment") {
      onClose();
    }
  }, [fetcher.data, onClose]);

  return (
    <Modal isOpen={isOpen} title="Add New Adjustment" onClose={onClose} closeOnBackdrop={false}>
      <fetcher.Form method="post">
        <input type="hidden" name="intent" value="add-adjustment" />
        {/* Amount */}
        <div className="mb-3">
          <label className="form-label">Amount</label>
          <input
            name="adjustmentAmount"
            type="string"
            className="form-control"
            placeholder="5000"
            required
          />
        </div>

        {/* Reason */}
        <div className="mb-3">
          <label className="form-label">Reason</label>
          <select
            name="reason"
            className="form-select"
            value={reason}
            onChange={handleReasonChange}
          >
            {ADJUSTMENT_REASON_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        {/* Effect selector */}
        <div className="mb-3">
          <label className="form-label">Effect</label>

          {isManualReason ? (
            <div>
              <div className="form-check">
                <input
                  className="form-check-input"
                  type="radio"
                  name="effect"
                  value="INCREASE"
                  checked={effect === "INCREASE"}
                  onChange={() => setEffect("INCREASE")}
                />
                <label className="form-check-label">Increase balance</label>
              </div>

              <div className="form-check">
                <input
                  className="form-check-input"
                  type="radio"
                  name="effect"
                  value="DECREASE"
                  checked={effect === "DECREASE"}
                  onChange={() => setEffect("DECREASE")}
                />
                <label className="form-check-label">Decrease balance</label>
              </div>
            </div>
          ) : (
            <input
              type="text"
              className="form-control"
              value={
                effect === "INCREASE" ? "Increase balance" : "Decrease balance"
              }
              disabled
            />
          )}
        </div>

        {/* Note */}
        <div className="mb-3">
          <label className="form-label">Note</label>
          <textarea
            name="note"
            className="form-control"
            placeholder="Note"
            required
          ></textarea>
        </div>

        {/* Submit */}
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
