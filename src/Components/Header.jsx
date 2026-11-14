import { Link, NavLink, useNavigate } from "react-router-dom";
import { useCart } from "../hooks/useCart.js";
import { useAuth } from "../hooks/useAuth.js";

export default function Header() {
  const { count } = useCart();
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  async function handleLogout() {
    await logout();
    navigate("/");
  }

  return (
    <header className="header">
      {/* Wrap the logo in a Link pointing to / */}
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
              Hi, {user.displayName || user.email}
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
      </nav>
    </header>
  );
}
