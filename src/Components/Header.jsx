import { Link, NavLink, useNavigate } from "react-router-dom";
import { useCart } from "../hooks/useCart.js";
import { useAuth } from "../hooks/useAuth.js";
import { useInstallPrompt } from "../hooks/useInstallPrompt.js";

export default function Header() {
  const { count } = useCart();
  const { user, role, logout } = useAuth();
  const navigate = useNavigate();
  const { canInstall, install } = useInstallPrompt();

  async function handleLogout() {
    await logout();
    navigate("/");
  }

  return (
    <header className="header">
      <h1 className="logo">
        <Link to="/" style={{ textDecoration: "none", color: "inherit" }}>
          CampusEats
        </Link>
      </h1>
      <nav className="nav">
        <NavLink
          to="/"
          className={({ isActive }) => (isActive ? "link active" : "link")}
        >
          Vendors
        </NavLink>

        {role === "vendor" && (
          <NavLink
            to="/dashboard"
            className={({ isActive }) => (isActive ? "link active" : "link")}
          >
            Dashboard
          </NavLink>
        )}

        {role === "admin" && (
          <NavLink
            to="/admin"
            className={({ isActive }) => (isActive ? "link active" : "link")}
          >
            Admin
          </NavLink>
        )}

        {role === "student" && (
          <NavLink
            to="/become-vendor"
            className={({ isActive }) => (isActive ? "link active" : "link")}
          >
            Sell food
          </NavLink>
        )}

        <NavLink
          to="/orders"
          className={({ isActive }) => (isActive ? "link active" : "link")}
        >
          Orders
        </NavLink>
        <NavLink
          to="/cart"
          className={({ isActive }) =>
            isActive ? "link cart active" : "link cart"
          }
        >
          Cart <span className="badge">{count}</span>
        </NavLink>

        {user ? (
          <>
            <span className="nav-greeting">
              Hi, {user.displayName || user.email} {role ? `(${role})` : ""}
            </span>
            <button
              onClick={handleLogout}
              className="link btn-link"
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                font: "inherit",
              }}
            >
              Log out
            </button>
          </>
        ) : (
          <NavLink
            to="/login"
            className={({ isActive }) => (isActive ? "link active" : "link")}
          >
            Log in
          </NavLink>
        )}
        {canInstall && (
          <button type="button" className="btn install-btn" onClick={install}>
            Install app
          </button>
        )}
      </nav>
    </header>
  );
}
