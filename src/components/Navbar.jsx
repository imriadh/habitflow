import { NavLink } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

export default function Navbar() {
  const { logOut } = useAuth();

  return (
    <nav className="navbar">
      <span className="navbar-brand">HabitFlow</span>

      <div className="navbar-links">
        <NavLink to="/" end className="navbar-link">
          Dashboard
        </NavLink>
        <NavLink to="/habits" className="navbar-link">
          Habits
        </NavLink>
      </div>

      <button className="btn btn-ghost" onClick={logOut}>
        Log out
      </button>
    </nav>
  );
}