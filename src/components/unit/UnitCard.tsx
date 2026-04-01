// components/UnitCard.tsx
import { Link } from "react-router-dom";
import type { Unit } from "../../types/propertyTypes";

export default function UnitCard({ unit }: { unit: Unit }) {
  return (
    <div className="col-12 col-sm-6 col-lg-4 col-xl-3">
      <div className="card h-100 shadow-sm border-0">
        <div className="entity-cover">
          <i className="fa-solid fa-door-open"></i>
        </div>

        <div className="card-body d-flex flex-column">
          <h5 className="card-title">{unit.unit_number}</h5>

          <p className="mb-1">Rent: ₹{unit.monthly_rent}</p>

          <p className="mb-3">
            Status:{" "}
            <span
              className={`badge ${
                unit.is_occupied ? "bg-success" : "bg-secondary"
              }`}
            >
              {unit.is_occupied ? "Occupied" : "Vacant"}
            </span>
          </p>

          <div className="mt-auto">
            <Link
              to={`/units/${unit.id}`}
              className="btn btn-outline-info btn-sm w-100"
            >
              View
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
