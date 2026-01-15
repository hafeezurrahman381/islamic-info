import { NavLink } from "react-router-dom";
import logo from "../assets/logo.jpg";
import "../Components/NavBar.css";

function NavBar() {
  return (
    <nav className="navbar">
      {/* Logo */}
      <div className="nav-logo">
        <img src={logo} alt="Islam360 Logo" />
      </div>

      {/* Links */}
      <ul className="nav-links">
        <li>
          <NavLink to="/" className="nav-item">
             Home
          </NavLink>
        </li>

          <li>
          <NavLink to="/features" className="nav-item">
             Features
          </NavLink>
        </li>

        <li>
          <NavLink to="/quran" className="nav-item">
             Learn Quran
          </NavLink>
        </li>

        <li>
          <NavLink to="/about" className="nav-item">
             About Us
          </NavLink>
        </li>
      </ul>

      {/* Buttons */}
      <div className="nav-buttons">
        <NavLink to="/support" className="btn support-btn">
           Support
        </NavLink>

        <NavLink to="/download" className="btn download-btn">
           Download App
        </NavLink>
      </div>
    </nav>
  );
}

export default NavBar;
