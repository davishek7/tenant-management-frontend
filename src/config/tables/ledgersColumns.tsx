import { Link } from "react-router-dom";
import type { RentLedger } from "../../types/ledgerTypes";
import { formatDate, formatMoney } from "../../lib/formatter";

export const getLedgersColumns = (
  pathname: string
) => {
  const cols = [
    {
      header: "Tenant",
      accessor: (l: RentLedger) => <strong>{l.tenant_name}</strong>,
    },
    {
      header: "Property",
      accessor: (l: RentLedger) => l.property_name,
    },
    {
      header: "Unit",
      accessor: (l: RentLedger) => l.unit_name,
    },
    {
      header: "Balance",
      accessor: (l: RentLedger) => (
        <strong
          className={Number(l.balance) > 0 ? "text-danger" : "text-success"}
        >
          ₹{formatMoney(l.balance)}
        </strong>
      ),
    },
    {
      header: "Last Activity",
      accessor: (l: RentLedger) => formatDate(l.last_activity),
    },
    {
      header: "Status",
      accessor: (l: RentLedger) => (
        <span
          className={`badge ${l.is_active ? "bg-success" : "bg-secondary"}`}
        >
          {l.is_active ? "Active" : "Vacated"}
        </span>
      ),
      className: "text-center",
    },
    {
      header: "Action",
      accessor: (l: RentLedger) => (
        <Link
          to={`/tenants/${l.tenant_id}/ledger`}
          state={{ from: pathname }}
          className="btn btn-sm btn-outline-info"
        >
          View
        </Link>
      ),
      className: "text-end",
    },
  ];

  return cols;
};
