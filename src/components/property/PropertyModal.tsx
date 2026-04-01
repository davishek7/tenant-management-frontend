import { useEffect } from "react";
import { useFetcher } from "react-router-dom";
import Modal from "../ui/Modal";
import type { Property } from "../../types/propertyTypes";

interface Props {
  isOpen: boolean;
  onClose: () => void;
  property?: Property;
}

export default function PropertyModal({ isOpen, onClose, property }: Props) {
  const fetcher = useFetcher();

  const isEdit = !!property;

  useEffect(() => {
    if (fetcher.data?.ok) {
      onClose();
    }
  }, [fetcher.data, onClose]);

  return (
    <Modal
      isOpen={isOpen}
      title={isEdit ? "Edit Property" : "Add New Property"}
      onClose={onClose}
      closeOnBackdrop={false}
    >
      <fetcher.Form method="post">
        <input
          type="hidden"
          name="intent"
          value={isEdit ? "edit-property" : "add-property"}
        />

        <div className="mb-3">
          <label className="form-label">Property Name</label>
          <input
            name="name"
            type="text"
            className="form-control"
            placeholder="Green Residency"
            defaultValue={property?.name || ""}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Address</label>
          <textarea
            name="address"
            className="form-control"
            placeholder="Mejia, Bankura"
            defaultValue={property?.address || ""}
            required
          ></textarea>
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
