import '../styles/Navbar.css'
import { FaSearch, FaBars, FaTimes } from "react-icons/fa";
import { useState } from "react";
import { Link } from "react-router-dom";  // import Link

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="navbar">
      {/* Logo wrapped in Link */}
      <div className="logo">
        <Link to="/" className="logo-link">
          AUTO<span className='lux'>LUX</span>
        </Link>
      </div>

      {/* Hamburger Icon */}
      <div className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
        {menuOpen ? <FaTimes /> : <FaBars />}
      </div>

      <ul className={`nav-links ${menuOpen ? "open" : ""}`}>
        <li><Link to="/collection">Collection</Link></li>
        <li><a href="/heritage">Heritage</a></li>
        <li><a href="/contact">Contact Us</a></li>
        <li><Link to="/login">Admin</Link></li>
      </ul>

      <div className="search-container">
        <input type="text" placeholder="Search..." />
        <button className="search-btn">
          <FaSearch />
        </button>
      </div>
    </nav>
  );
}
