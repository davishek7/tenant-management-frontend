import Stat from "../../components/ui/Stat";
import { useLoaderData, Link } from "react-router-dom";
import type { Dashboard } from "../../types/dashboardTypes";
import { formatMoney, formatDate } from "../../lib/formatter";

export default function Dashboard() {
  const {
    properties_count,
    units_count,
    tenants_count,
    monthly_income,
    pending_dues,
    total_expense,
    recent_activities,
    activity_count,
  } = useLoaderData() as Dashboard;

  const stats = [
    { label: "Properties", value: properties_count },
    { label: "Units", value: units_count },
    { label: "Active Tenants", value: tenants_count },
    { label: "Monthly Income", value: `₹${formatMoney(monthly_income)}` },
    { label: "Pending Dues", value: `₹${formatMoney(pending_dues)}` },
    { label: "Total Expense", value: `₹${formatMoney(total_expense)}` },
  ];

  return (
    <>
      <h2 className="mb-4">Dashboard</h2>

      {/* Stats */}
      <div className="row g-3 mb-4">
        {stats.map((item) => (
          <Stat key={item.label} label={item.label} value={item.value} />
        ))}
      </div>

      <div className="row g-3">
        {/* Recent activity */}
        <div className="col-lg-6">
          <div className="card shadow-sm h-100">
            <div className="card-body">
              <div className="d-flex justify-content-between align-items-center mb-3">
                <h6 className="fw-semibold mb-0">Recent Activities</h6>

                {activity_count > 5 && (
                  <Link
                    to="/activities"
                    className="text-muted small fw-medium text-decoration-none"
                  >
                    View all <i className="fa-solid fa-arrow-right-long"></i>
                  </Link>
                )}
              </div>
              <ul className="list-group list-group-flush small">
                {recent_activities.length > 0 ? (
                  <ul className="list-group list-group-flush small">
                    {recent_activities.map((activity) => (
                      <li
                        key={activity.id}
                        className="list-group-item d-flex justify-content-between align-items-center"
                      >
                        {activity.description}
                        <small className="text-muted">
                          {formatDate(activity.created_at)}
                        </small>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-muted small mb-0">No activities found</p>
                )}
              </ul>
            </div>
          </div>
        </div>

        {/* Occupancy */}
        <div className="col-lg-6">
          <div className="card shadow-sm h-100">
            <div className="card-body">
              <h6 className="fw-semibold mb-3">Occupancy</h6>

              <div className="mb-3">
                <div className="d-flex justify-content-between small">
                  <span>My Own Home</span>
                  <span>66%</span>
                </div>
                <div className="progress">
                  <div className="progress-bar" style={{ width: "66%" }} />
                </div>
              </div>

              <div>
                <div className="d-flex justify-content-between small">
                  <span>My Own Shop</span>
                  <span>100%</span>
                </div>
                <div className="progress">
                  <div className="progress-bar" style={{ width: "100%" }} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
