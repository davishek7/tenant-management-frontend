import { Link } from "react-router-dom";
import type { Tenant } from "../../types/unitTypes";
import { formatDate, formatMoney } from "../../lib/formatter";

export const getTenantColumns = (
  pathname: string
) => {
  const cols = [
    {
      header: "Name",
      accessor: (t: Tenant) => <strong>{t.name}</strong>,
    },
    {
      header: "Phone",
      accessor: (t: Tenant) => t.phone,
    },
    {
      header: "Property",
      accessor: (t: Tenant) => t.property_name ?? "-",
    },
    {
      header: "Unit",
      accessor: (t: Tenant) => t.unit_name ?? "-",
    },
    {
      header: "Move-in Date",
      accessor: (t: Tenant) => formatDate(t.move_in_date),
    },
    {
      header: "Deposit",
      accessor: (t: Tenant) => `₹${formatMoney(t.deposit_amount)}`,
      className: "text-end",
    },
    {
      header: "Status",
      accessor: (t: Tenant) => (
        <span
          className={`badge ${t.is_active ? "bg-success" : "bg-secondary"}`}
        >
          {t.is_active ? "Active" : "Vacated"}
        </span>
      ),
      className: "text-center",
    },
    {
      header: "Action",
      accessor: (t: Tenant) => (
        <Link
          to={`/tenants/${t.id}`}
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
