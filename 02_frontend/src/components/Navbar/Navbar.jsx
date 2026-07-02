import { NavLink, useNavigate } from "react-router-dom";
import "./Navbar.css";
import Button from "../ui/Button";

function Navbar() {
  const navigate = useNavigate();

  return (
    <nav className="navbar">
      <div className="container navbar-container">

        <div
          className="logo"
          onClick={() => navigate("/")}
        >
          🤖 AI Resume <span>Analyzer</span>
        </div>

        <ul className="nav-links">

          <li>
            <NavLink
              to="/"
              className={({ isActive }) =>
                isActive ? "nav-item active" : "nav-item"
              }
            >
              Home
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/upload"
              className={({ isActive }) =>
                isActive ? "nav-item active" : "nav-item"
              }
            >
              Upload
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/result"
              className={({ isActive }) =>
                isActive ? "nav-item active" : "nav-item"
              }
            >
              Results
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/about"
              className={({ isActive }) =>
                isActive ? "nav-item active" : "nav-item"
              }
            >
              About
            </NavLink>
          </li>

        </ul>

        <Button
          size="small"
          onClick={() => navigate("/upload")}
        >
          🚀 Upload Resume
        </Button>

      </div>
    </nav>
  );
}

export default Navbar;