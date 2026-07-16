import { useState, useEffect } from "react";
import axios from "axios";
import "./DashboardHome.css";

export default function DashboardHome() {
  const [totalCars, setTotalCars] = useState(0);
  const [totalCategories, setTotalCategories] = useState(0);
  const [featuredCars, setFeaturedCars] = useState(0);
  const [adminName, setAdminName] = useState("");

  useEffect(() => {
    // Get admin username from localStorage
    const storedName = localStorage.getItem("adminUsername");
    if (storedName) {
      setAdminName(storedName);
    }
    // Fetch cars

    axios.get("http://localhost:5000/api/cars")
      .then(res => {
        setTotalCars(res.data.length);
        setFeaturedCars(res.data.filter(car => car.featured).length);
      })
      .catch(err => console.error(err));

    // Fetch categories
    axios.get("http://localhost:5000/api/categories")
      .then(res => setTotalCategories(res.data.length))
      .catch(err => console.error(err));
  }, []);

  return (
    <>
      <h1 className="dashboard-title"> 
         Welcome {adminName ? adminName : "Admin"} to Admin Dashboard
         </h1>
      <div className="stats-grid">
        <div className="stats-card">Total Cars: {totalCars}</div>
        <div className="stats-card">Categories: {totalCategories}</div>
        <div className="stats-card">Featured Cars: {featuredCars}</div>
      </div>
    </>
  );
}
