import { Link } from "react-router-dom";
import type { Property } from "../../types/propertyTypes";

export function PropertyCard({ property }: { property: Property }) {
  return (
    <div className="card h-100 shadow-sm border-0">
      <div className="entity-cover">
        <i className="fa-solid fa-building"></i>
      </div>

      <div className="card-body d-flex flex-column">
        <h5 className="card-title">{property.name}</h5>
        <p className="text-muted small mb-2">{property.address}</p>

        <div className="d-flex justify-content-between mb-3">
          <span>
            <i className="fa-solid fa-building"></i> {property.unit_count} units
          </span>
          <span>
            <i className="bi bi-cash"></i> ₹{property.total_rent}
          </span>
        </div>

        <div className="mt-auto">
          <Link
            to={`/properties/${property.id}`}
            className="btn btn-outline-info btn-sm w-100"
          >
            View
          </Link>
        </div>
      </div>
    </div>
  );
}
