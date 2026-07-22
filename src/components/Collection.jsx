import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Collection.css";
import { BASE_URL } from "../services/api";

export default function Collection() {
  const [categories, setCategories] = useState([]);
  const [cars, setCars] = useState([]);
  const [selectedCategoryName, setSelectedCategoryName] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetch(`${BASE_URL}/categories`)
      .then((res) => res.json())
      .then((data) => setCategories(data))
      .catch((err) => console.error("Error fetching categories:", err));
  }, []);

  useEffect(() => {
    fetch(`${BASE_URL}/cars`)
      .then((res) => res.json())
      .then((data) => setCars(data))
      .catch((err) => console.error("Error fetching cars:", err));
  }, []);

  const filteredCars = selectedCategoryName
    ? cars.filter(
        (car) =>
          car.category_id &&
          car.category_id.category_name === selectedCategoryName
      )
    : [];

  return (
    <div className="collection-section">
      <h2 className="collection-title">Our Collection</h2>

      <div className="categories">
        {categories.map((cat) => (
          <button
            key={cat._id}
            className={`category-btn ${
              selectedCategoryName === cat.category_name ? "active" : ""
            }`}
            onClick={() => setSelectedCategoryName(cat.category_name)}
          >
            {cat.category_name}
          </button>
        ))}
      </div>

      <div className="cars-grid">
        {filteredCars.length > 0 ? (
          filteredCars.map((car) => (
            <div key={car._id} className="car-card">
              <div className="image-container">
                <img src={car.car_image} alt={car.car_name} />
                <div className="overlay">
                  <button
                    className="discover-btn"
                    onClick={() => navigate(`/cars/${car._id}`)}
                  >
                    Discover
                  </button>
                </div>
              </div>
              <h3>{car.car_name}</h3>
            </div>
          ))
        ) : (
          <p className="empty-msg">Select a category to view cars.</p>
        )}
      </div>
    </div>
  );
}
