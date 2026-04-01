interface ModalProps {
  isOpen: boolean;
  title?: string;
  onClose: () => void;
  children: React.ReactNode;
  closeOnBackdrop?: boolean;
  isCentered?: boolean;
}

export default function Modal({
  isOpen,
  title,
  onClose,
  children,
  closeOnBackdrop,
  isCentered,
}: ModalProps) {
  if (!isOpen) return null;

  return (
    <>
      {/* backdrop */}
      <div className="modal-backdrop fade show" />

      <div
        className="modal fade show"
        style={{ display: "block" }}
        tabIndex={-1}
        onClick={(e) => {
          if (closeOnBackdrop && e.target === e.currentTarget) {
            onClose();
          }
        }}
      >
        <div
          className={`modal-dialog ${isCentered && "modal-dialog-centered"}`}
        >
          <div className="modal-content">
            <div className="modal-header">
              {title && <h5 className="modal-title">{title}</h5>}
              <button type="button" className="btn-close" onClick={onClose} />
            </div>

            <div className="modal-body">{children}</div>
          </div>
        </div>
      </div>
    </>
  );
}
