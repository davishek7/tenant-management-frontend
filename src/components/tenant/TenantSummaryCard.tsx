import { Link } from "react-router-dom";
import { formatDate, formatMoney } from "../../lib/formatter";
import type { Tenant } from "../../types/unitTypes";

export default function TenantSummaryCard({ tenant }: { tenant: Tenant }) {
  return (
    <div className="card shadow-sm border-0 h-100">
      <div className="entity-cover">
        <i className="fa-solid fa-user"></i>
      </div>

      <div className="card-body d-flex flex-column">
        <h5 className="mb-1">{tenant.name}</h5>
        <p className="text-muted mb-2">Tenant</p>

        <ul className="list-unstyled small mb-3">
          <li>
            <i className="fa-solid fa-phone"></i> {tenant.phone}
          </li>
          <li>
            <i className="fa-solid fa-calendar"></i>{" "}
            {formatDate(tenant.move_in_date)}
          </li>
          <li>
            <i className="fa-solid fa-indian-rupee-sign"></i> ₹
            {formatMoney(tenant.deposit_amount)}
          </li>
        </ul>

        <div className="ms-auto">
          <Link
            to={`/tenants/${tenant.id}`}
            state={{ from: location.pathname }}
            className="btn btn-outline-info btn-sm"
          >
            View Tenant
          </Link>
        </div>
      </div>
    </div>
  );
}
