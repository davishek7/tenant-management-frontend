import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Offcanvas from "../ui/Offcanvas";
import { api } from "../../lib/axios";
import { toast } from "react-toastify";
import type { RentLedgerDetails } from "../../types/ledgerTypes";
import { formatDate, formatMoney } from "../../lib/formatter";

interface Props {
  // tenantId: string;
  entry: RentLedgerDetails | null;
  onClose: () => void;
}

export default function LedgerEntryDetailsOffcanvas({
  // tenantId,
  entry,
  onClose,
}: Props) {
  const [details, setDetails] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    if (!entry) return;

    async function fetchDetails() {
      if (!entry?.reference_id) return;

      setLoading(true);
      setError("");
      setDetails(null);

      try {
        let res;

        if (entry?.source_type === "PAYMENT") {
          res = await api.get(`/payment/${entry.reference_id}`);
        } else if (entry?.source_type === "UTILITY") {
          res = await api.get(`/utility/${entry.reference_id}`);
        } else if (entry?.source_type === "ADJUSTMENT") {
          res = await api.get(`/adjustment/${entry.reference_id}`);
        }

        setDetails(res?.data);
      } catch (err) {
        setError("Failed to load details");
      } finally {
        setLoading(false);
      }
    }

    fetchDetails();
  }, [entry]);

  const handleReversePayment = async () => {
    const { data } = await api.post(`/payment/${entry?.reference_id}/reverse`);
    toast.success(data.message);
    navigate(`/tenants/${entry?.tenant_id}/ledger`);
    onClose();
  };

  return (
    <Offcanvas isOpen={!!entry} title="Entry Details" onClose={onClose}>
      {loading && <p>Loading...</p>}

      {error && <p className="text-danger">{error}</p>}

      {!loading && details && (
        <div>
          {entry?.source_type === "PAYMENT" && (
            <>
              <p>
                <strong>Payment Mode:</strong> {details.payment_mode}
              </p>
              <p>
                <strong>Paid On:</strong> {formatDate(details.paid_on)}
              </p>
              <p>
                <strong>Amount:</strong> ₹{formatMoney(details.amount)}
              </p>
              {details.is_reversed ? (
                <span className="badge text-bg-danger">
                  Reversed on {formatDate(details.reversed_on)}
                </span>
              ) : (
                <button
                  className="btn btn-danger btn-sm"
                  onClick={handleReversePayment}
                >
                  Reverse Payment
                </button>
              )}
            </>
          )}

          {entry?.source_type === "UTILITY" && (
            <>
              <p>
                <strong>Utility Type:</strong> {details.utility_type}
              </p>
              <p>
                <strong>Period:</strong> {formatDate(details.period)}
              </p>
              <p>
                <strong>Amount:</strong> ₹{formatMoney(details.amount)}
              </p>
            </>
          )}

          {entry?.source_type === "ADJUSTMENT" && (
            <>
              <p>
                <strong>Reason:</strong> {details.reason}
              </p>
              <p>
                <strong>Note:</strong> {details.note}
              </p>
              <p>
                <strong>Amount:</strong> ₹{formatMoney(details.amount)}
              </p>
              <p>
                <strong>Adjusted On:</strong> ₹{formatDate(details.created_at)}
              </p>
            </>
          )}
        </div>
      )}
    </Offcanvas>
  );
}
