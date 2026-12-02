import '../styles/Navbar.css'
import { FaSearch, FaBars, FaTimes } from "react-icons/fa";
import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import ThemeToggle from "./ThemeToggle";

export default function Navbar({ theme, onToggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    if (query.trim() === "") {
      return;
    }

const fetchResults = async () => {
  try {
    const res = await fetch(`http://localhost:5000/api/cars?search=${query}`);
    let data = await res.json();

    // Sort results by best match
    data.sort((a, b) => {
      const q = query.toLowerCase();
      const aName = a.car_name.toLowerCase();
      const bName = b.car_name.toLowerCase();

      if (aName === q) return -1;
      if (bName === q) return 1;
      if (aName.startsWith(q) && !bName.startsWith(q)) return -1;
      if (bName.startsWith(q) && !aName.startsWith(q)) return 1;
      return aName.localeCompare(bName);
    });

    setResults(data);
  } catch (err) {
    console.error("Search error:", err);
  }
};


    const delayDebounce = setTimeout(fetchResults, 300); // debounce
    return () => clearTimeout(delayDebounce);
  }, [query]);

  const handleSelect = (carId) => {
    setQuery("");
    setResults([]);
    navigate(`/cars/${carId}`);
  };

  return (
    <nav className="navbar">
      {/* Logo */}
      <div className="logo">
        <Link to="/" className="logo-link">
          AUTO<span className='lux'>LUX</span>
        </Link>
      </div>

      {/* Hamburger Icon */}
      <button
        className="hamburger"
        type="button"
        onClick={() => setMenuOpen((open) => !open)}
        aria-expanded={menuOpen}
        aria-controls="primary-navigation"
        aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
      >
        {menuOpen ? <FaTimes /> : <FaBars />}
      </button>

      <ul id="primary-navigation" className={`nav-links ${menuOpen ? "open" : ""}`}>
        <li><Link to="/collection">Collection</Link></li>
        <li><Link to="/heritage">Heritage</Link></li>
        <li><Link to="/contactus">Contact Us</Link></li>
      </ul>

      <ThemeToggle theme={theme} onToggle={onToggleTheme} className="navbar-theme-toggle" />

      {/* Search */}
      <div className="search-container">
        <input
          type="text"
          placeholder="Search cars..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button className="search-btn">
          <FaSearch />
        </button>

        {/* Dropdown results */}
        {query.trim() !== "" && results.length > 0 && (
          <ul className="search-dropdown">
            {results.map((car) => (
              <li key={car._id} onClick={() => handleSelect(car._id)}>
                {car.car_name}
              </li>
            ))}
          </ul>
        )}
      </div>
    </nav>
  );
}
