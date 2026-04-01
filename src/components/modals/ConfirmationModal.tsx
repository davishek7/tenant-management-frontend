import Modal from "../ui/Modal";

interface ConfirmationModalProps {
  item?: string;
  action: string;
  actionButtonText?: string;
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

export default function ConfirmationModal({
  item,
  action,
  actionButtonText,
  isOpen,
  onClose,
  onConfirm,
}: ConfirmationModalProps) {
  if (!isOpen) return null;

  return (
    <Modal
      isOpen={isOpen}
      title={`Confirm ${action}`}
      onClose={onClose}
      closeOnBackdrop
      isCentered
    >
      <p>
        Are you sure you want to {action} {item}?
      </p>
      <div className="d-flex justify-content-end">
        <button className="btn btn-sm btn-outline-secondary me-2" onClick={onClose}>
          Cancel
        </button>
        <button className="btn btn-sm btn-danger" onClick={onConfirm}>
          {actionButtonText}
        </button>
      </div>
    </Modal>
  );
}
