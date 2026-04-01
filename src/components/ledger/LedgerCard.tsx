import { Link } from "react-router-dom"

export default function LedgerCard({ tenantId }: { tenantId: string }) {
  return (
    <Link
      to={`/tenants/${tenantId}/ledger`}
      state={{ from: location.pathname }}
      className="text-decoration-none"
    >
      <div className="card shadow-sm border-0 h-100">
        <div className="entity-cover">
          <i className="fa-solid fa-book"></i>
        </div>

        <div className="card-body text-center">
          <h6 className="mb-1">Rent Ledger</h6>
          <small className="text-muted">
            View rent and payment history
          </small>
        </div>
      </div>
    </Link>
  )
}
