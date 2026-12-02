import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { FaArrowRight, FaCar, FaLayerGroup, FaStar, FaRegClock } from "react-icons/fa";
import { getCars, getCategories } from "../services/api";
import "./DashboardHome.css";

export default function DashboardHome() {
  const [totalCars, setTotalCars] = useState(0);
  const [totalCategories, setTotalCategories] = useState(0);
  const [featuredCars, setFeaturedCars] = useState(0);
  const [heroCar, setHeroCar] = useState(null);
  const [adminName] = useState(() => localStorage.getItem("adminUsername") || "");

  useEffect(() => {
    getCars()
      .then((res) => {
        const cars = res.data;
        setTotalCars(cars.length);
        const featured = cars.filter((car) => car.featured);
        setFeaturedCars(featured.length);
        setHeroCar(featured[0] || cars[0] || null);
      })
      .catch((err) => console.error(err));

    getCategories()
      .then((res) => setTotalCategories(res.data.length))
      .catch((err) => console.error(err));
  }, []);

  return (
    <main className="dashboard-page">
      <header className="dashboard-heading">
        <div>
          <span className="dashboard-eyebrow">AUTOLUX / OVERVIEW</span>
          <h1>Welcome back, <span>{adminName || "Admin"}</span></h1>
          <p>Manage your collection and keep every detail exceptional.</p>
        </div>
        <div className="dashboard-date">
          <FaRegClock aria-hidden="true" />
          <span>Admin workspace</span>
        </div>
      </header>

      <section className="stats-grid" aria-label="Collection overview">
        <article className="stats-card">
          <span className="stats-icon"><FaCar aria-hidden="true" /></span>
          <div>
            <p>Total cars</p>
            <strong>{totalCars}</strong>
          </div>
          <Link to="/admin/cars" aria-label="Manage cars"><FaArrowRight /></Link>
        </article>
        <article className="stats-card">
          <span className="stats-icon"><FaLayerGroup aria-hidden="true" /></span>
          <div>
            <p>Categories</p>
            <strong>{totalCategories}</strong>
          </div>
          <Link to="/admin/categories" aria-label="Manage categories"><FaArrowRight /></Link>
        </article>
        <article className="stats-card">
          <span className="stats-icon"><FaStar aria-hidden="true" /></span>
          <div>
            <p>Featured cars</p>
            <strong>{featuredCars}</strong>
          </div>
          <Link to="/admin/cars" aria-label="Manage featured cars"><FaArrowRight /></Link>
        </article>
      </section>

      <section className="dashboard-showcase">
        {heroCar?.car_image && (
          <img className="showcase-image" src={heroCar.car_image} alt={heroCar.car_name} />
        )}
        <div className="showcase-copy">
          <span className="dashboard-eyebrow">THE AUTOLUX EDITION</span>
          <h2>{heroCar?.car_name || "A collection worth remembering."}</h2>
          <p>
            Every vehicle tells a story. Keep your collection curated, your featured
            picks current, and your showroom experience unmistakably yours.
          </p>
          <Link to="/admin/cars" className="showcase-link">
            Manage the collection <FaArrowRight aria-hidden="true" />
          </Link>
        </div>
        <div className="showcase-mark" aria-hidden="true">A</div>
      </section>

      <section className="dashboard-quick-links" aria-label="Quick management links">
        <div>
          <h2>Quick access</h2>
          <p>Jump straight into the tools you use most.</p>
        </div>
        <Link to="/admin/banners">Update banners <FaArrowRight aria-hidden="true" /></Link>
        <Link to="/admin/contact">View enquiries <FaArrowRight aria-hidden="true" /></Link>
        <Link to="/admin/reachus">Contact details <FaArrowRight aria-hidden="true" /></Link>
      </section>
    </main>
  );
}
