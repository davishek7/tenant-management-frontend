import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

function Sidebar() {
  const { user } = useAuth();
  const location = useLocation();

  return (
    <div id="layoutSidenav_nav">
      <nav className="sb-sidenav sb-sidenav-dark">
        <div className="sb-sidenav-menu">
          <div className="nav">
            <Link
              className={`nav-link ${location.pathname === "/" ? "active" : ""
                }`}
              to="/"
            >
              <div className="sb-nav-link-icon">
                <i className="fa-solid fa-gauge-high"></i>
              </div>
              Dashboard
            </Link>
            <Link
              className={`nav-link ${location.pathname === "/properties" ? "active" : ""
                }`}
              to="/properties"
            >
              <div className="sb-nav-link-icon">
                <i className="fa-solid fa-building"></i>
              </div>
              Properties
            </Link>
            <Link
              className={`nav-link ${location.pathname === "/tenants" ? "active" : ""
                }`}
              to="/tenants"
            >
              <div className="sb-nav-link-icon">
                <i className="fa-solid fa-users"></i>
              </div>
              Tenants
            </Link>
            <Link
              className={`nav-link ${location.pathname === "/rent-ledgers" ? "active" : ""
                }`}
              to="/rent-ledgers"
            >
              <div className="sb-nav-link-icon">
                <i className="fa-solid fa-book"></i>
              </div>
              Rent Ledgers
            </Link>
            <Link
              className={`nav-link ${location.pathname === "/expenses" ? "active" : ""
                }`}
              to="/expenses"
            >
              <div className="sb-nav-link-icon">
                <i className="fa-solid fa-indian-rupee-sign"></i>
              </div>
              Expenses
            </Link>
            <Link
              className={`nav-link ${location.pathname === "/activities" ? "active" : ""
                }`}
              to="/activities"
            >
              <div className="sb-nav-link-icon">
                <i className="fa-solid fa-bars-staggered"></i>
              </div>
              Activities
            </Link>
            <Link
              className={`nav-link ${location.pathname === "/notifications" ? "active" : ""
                }`}
              to="/notifications"
            >
              <div className="sb-nav-link-icon">
                <i className="fa-solid fa-bell"></i>
              </div>
              Notifications
            </Link>
          </div>
        </div>
        <div className="sb-sidenav-footer">
          <div className="small">Logged in as:</div>
          <i className="fa-solid fa-user"></i> {user?.name}
        </div>
      </nav>
    </div>
  );
}

export default Sidebar;
