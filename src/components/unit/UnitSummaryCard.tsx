import type { UnitDetails } from "../../types/unitTypes"
import { formatDate } from "../../lib/formatter"


export default function UnitSummaryCard({ unit }: { unit: UnitDetails }) {
  return (
    <div className="card shadow-sm border-0 h-100">
      <div className="entity-cover">
        <i className="fa-solid fa-door-open"></i>
      </div>

      <div className="card-body">
        <div className="d-flex justify-content-between">
          <span className="text-muted">Created</span>
          <strong>{formatDate(unit.created_at)}</strong>
        </div>

        <div className="d-flex justify-content-between">
          <span className="text-muted">Updated</span>
          <strong>{formatDate(unit.updated_at)}</strong>
        </div>
      </div>
    </div>
  )
}