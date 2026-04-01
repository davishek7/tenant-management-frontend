import type { ReactNode } from "react";

interface OffcanvasProps {
  isOpen: boolean;
  title?: string;
  onClose: () => void;
  children: ReactNode;
}

export default function Offcanvas({
  isOpen,
  title = "Details",
  onClose,
  children,
}: OffcanvasProps) {
  if (!isOpen) return null;

  return (
    <>
      <div
        className="offcanvas offcanvas-end show"
        style={{ visibility: "visible" }}
        tabIndex={-1}
      >
        <div className="offcanvas-header">
          <h5 className="offcanvas-title">{title}</h5>
          <button
            type="button"
            className="btn-close"
            onClick={onClose}
          />
        </div>

        <div className="offcanvas-body">
          {children}
        </div>
      </div>

      <div
        className="offcanvas-backdrop fade show"
        onClick={onClose}
      />
    </>
  );
}
