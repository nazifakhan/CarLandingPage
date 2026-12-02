import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import ThemeToggle from "./ThemeToggle";
import {
  FaCar,
  FaList,
  FaImage,
  FaInfoCircle,
  FaEnvelope,
  FaSignOutAlt,
  FaTachometerAlt,
  FaBars,
  FaTimes,
  FaSortNumericUp,   // new icon for counters
  FaPhoneAlt,
} from "react-icons/fa";
import "./Sidebar.css";

export default function Sidebar({ theme, onToggleTheme }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("isAdminLoggedIn");
    navigate("/login");
  };

  return (
    <div className={`sidebar-container ${mobileOpen ? "mobile-open" : ""}`}>
      <div className="sidebar-header">
        <h2 className="sidebar-title">CarInfo Admin</h2>
        <button
          className="sidebar-toggle"
          type="button"
          onClick={() => setMobileOpen((open) => !open)}
          aria-expanded={mobileOpen}
          aria-controls="admin-navigation"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
        >
          {mobileOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      <nav id="admin-navigation" className={`sidebar-nav ${mobileOpen ? "open" : ""}`}>
        <ul className="sidebar-links">
          <li>
            <NavLink to="/dashboard" onClick={() => setMobileOpen(false)}>
              <FaTachometerAlt className="icon" /> Dashboard
            </NavLink>
          </li>
          <li>
            <NavLink to="/admin/cars" onClick={() => setMobileOpen(false)}>
              <FaCar className="icon" /> Cars
            </NavLink>
          </li>
          <li>
            <NavLink to="/admin/categories" onClick={() => setMobileOpen(false)}>
              <FaList className="icon" /> Categories
            </NavLink>
          </li>
          <li>
            <NavLink to="/admin/banners" onClick={() => setMobileOpen(false)}>
              <FaImage className="icon" /> Banners
            </NavLink>
          </li>
          <li>
            <NavLink to="/admin/info" onClick={() => setMobileOpen(false)}>
              <FaInfoCircle className="icon" /> Information
            </NavLink>
          </li>
          <li>
            <NavLink to="/admin/contact" onClick={() => setMobileOpen(false)}>
              <FaEnvelope className="icon" /> Contact Forms
            </NavLink>
          </li>
          <li>
            <NavLink to="/admin/counters" onClick={() => setMobileOpen(false)}>
                  <FaSortNumericUp className="icon" /> Counters
            </NavLink>
          </li>
          <li>
            <NavLink to="/admin/reachus" onClick={() => setMobileOpen(false)}>
              <FaPhoneAlt className="icon" /> Contact Details
            </NavLink>
          </li>
        </ul>
      </nav>

      <div className="sidebar-actions">
        <ThemeToggle theme={theme} onToggle={onToggleTheme} className="sidebar-theme-toggle" />
        <div className="logout-section">
          <button className="logout-btn" onClick={handleLogout}>
            <FaSignOutAlt className="icon" /> Logout
          </button>
        </div>
      </div>
    </div>
  );
}
