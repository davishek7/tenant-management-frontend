import Modal from "../ui/Modal";
import { useFetcher } from "react-router-dom";
import { useEffect } from "react";
import type { Expense } from "../../types/expenseTypes";

interface Props {
  isOpen: boolean;
  onClose: () => void;
  propertyId: string;
  expense?: Expense;
}

export default function ExpenseModal({
  isOpen,
  onClose,
  propertyId,
  expense,
}: Props) {
  const fetcher = useFetcher();
  const isEdit = !!expense;

  useEffect(() => {
    if (fetcher.data?.ok) {
      onClose();
    }
  }, [fetcher.data, onClose]);

  return (
    <Modal
      isOpen={isOpen}
      title={isEdit ? "Edit Expense" : "Add Expense"}
      onClose={onClose}
      closeOnBackdrop={false}
    >
      <fetcher.Form
        method="post"
        action={isEdit ? `/expenses/${expense?.id}` : "/expenses"}
      >
        {!isEdit && (
          <input type="hidden" name="property_id" value={propertyId} />
        )}
        <input
          type="hidden"
          name="intent"
          value={isEdit ? "edit-expense" : "add-expense"}
        />

        <div className="mb-3">
          <label className="form-label">Title</label>
          <input
            name="title"
            type="text"
            className="form-control"
            placeholder="Expense Title"
            defaultValue={expense?.title || ""}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Amount</label>
          <input
            name="amount"
            type="text"
            className="form-control"
            placeholder="5000"
            defaultValue={expense?.amount || ""}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Date</label>
          <input
            name="expense_date"
            type="date"
            className="form-control"
            defaultValue={expense?.expense_date || ""}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Remarks</label>
          <textarea
            name="remarks"
            className="form-control"
            placeholder="Expense Remarks"
            defaultValue={expense?.remarks || ""}
            required
          ></textarea>
        </div>

        <div className="d-flex justify-content-end">
          <button
            className="btn btn-sm btn-outline-secondary me-2"
            onClick={onClose}
          >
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
