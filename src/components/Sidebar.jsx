import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FaCar,
  FaList,
  FaImage,
  FaInfoCircle,
  FaEnvelope,
  FaSignOutAlt,
  FaTachometerAlt,
  FaTimes,
  FaSortNumericUp,   // new icon for counters
  FaPhoneAlt,
} from "react-icons/fa";
import "./Sidebar.css";

export default function Sidebar() {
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
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
        >
          {mobileOpen ? <FaTimes /> : " "}
        </button>
      </div>

      <nav className={`sidebar-nav ${mobileOpen ? "open" : ""}`}>
        <ul className="sidebar-links">
          <li>
            <Link to="/dashboard" onClick={() => setMobileOpen(false)}>
              <FaTachometerAlt className="icon" /> Dashboard
            </Link>
          </li>
          <li>
            <Link to="/admin/cars" onClick={() => setMobileOpen(false)}>
              <FaCar className="icon" /> Cars
            </Link>
          </li>
          <li>
            <Link to="/admin/categories" onClick={() => setMobileOpen(false)}>
              <FaList className="icon" /> Categories
            </Link>
          </li>
          <li>
            <Link to="/admin/banners" onClick={() => setMobileOpen(false)}>
              <FaImage className="icon" /> Banners
            </Link>
          </li>
          <li>
            <Link to="/admin/info" onClick={() => setMobileOpen(false)}>
              <FaInfoCircle className="icon" /> Information
            </Link>
          </li>
          <li>
            <Link to="/admin/contact" onClick={() => setMobileOpen(false)}>
              <FaEnvelope className="icon" /> Contact Forms
            </Link>
          </li>
          <li>
            <Link to="/admin/counters" onClick={() => setMobileOpen(false)}>
              <FaSortNumericUp className="icon" /> Counters
            </Link>
          </li>
                    <li>
            <Link to="/admin/reachus" onClick={() => setMobileOpen(false)}>
              <FaPhoneAlt className="icon" /> Contact Details
            </Link>
          </li>
        </ul>
      </nav>

      <div className="logout-section">
        <button className="logout-btn" onClick={handleLogout}>
          <FaSignOutAlt className="icon" /> Logout
        </button>
      </div>
    </div>
  );
}
