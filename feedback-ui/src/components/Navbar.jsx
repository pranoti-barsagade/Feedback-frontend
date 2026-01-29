import { NavLink } from "react-router-dom";
import "../styles/feedback.css";

const Navbar = () => {
  return (
    <nav className="navbar">
      <h1 className="logo">Feedback App</h1>

      <div className="nav-links">
        <NavLink
          to="/"
          className={({ isActive }) =>
            isActive ? "nav-link active" : "nav-link"
          }
        >
          All Feedbacks
        </NavLink>

        <NavLink
          to="/add"
          className={({ isActive }) =>
            isActive ? "nav-link active" : "nav-link"
          }
        >
          Add Feedback
        </NavLink>
      </div>
    </nav>
  );
};

export default Navbar;
