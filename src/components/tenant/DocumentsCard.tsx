import { Link } from "react-router-dom"

export default function DocumentsCard({ tenantId }: { tenantId: string }) {
  return (
    <Link
      to={`/tenants/${tenantId}/documents`}
      className="text-decoration-none"
    >
      <div className="card shadow-sm border-0 h-100">
        <div className="entity-cover">
          <i className="fa-solid fa-file"></i>
        </div>

        <div className="card-body text-center">
          <h6 className="mb-1">Documents</h6>
          <small className="text-muted">
            ID proofs and agreements
          </small>
        </div>
      </div>
    </Link>
  )
}
