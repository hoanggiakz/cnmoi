import { Link } from "react-router-dom";

const Sidebar = () => {
  const role = localStorage.getItem("role");

  return (
    <div className="bg-light border-end vh-100 p-3" style={{ width: "220px" }}>
      <ul className="nav flex-column">

        {/* ADMIN */}
        {role === "ADMIN" && (
          <>
            <li className="nav-item mb-2">
              <Link className="nav-link" to="/dashboard">
                📊 Dashboard
              </Link>
            </li>

            <li className="nav-item mb-2">
              <Link className="nav-link" to="/orders">
                🧾 Orders
              </Link>
            </li>
          </>
        )}

        {/* ADMIN + STAFF */}
        {(role === "ADMIN" || role === "STAFF") && (
          <li className="nav-item mb-2">
            <Link className="nav-link" to="/inventory">
              📦 Inventory
            </Link>
          </li>
        )}

      </ul>
    </div>
  );
};

export default Sidebar;
