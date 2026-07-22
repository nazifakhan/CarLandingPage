import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/FeaturedCars.css";
import { BASE_URL } from "../services/api";

export default function FeaturedCars() {
  const [cars, setCars] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetch(`${BASE_URL}/cars`)
      .then((res) => res.json())
      .then((data) => {
        const featuredCars = data.filter((car) => car.featured === true);
        // duplicate array for seamless loop
        setCars([...featuredCars, ...featuredCars]);
      })
      .catch((err) => console.error("Error fetching cars:", err));
  }, []);

  const handleClick = (id) => {
    navigate(`/cars/${id}`);
  };

  return (
    <div className="featured-section">
      <h2 className="h2">Featured Masterpieces</h2>
      <div className="featured-cars">
        <div className="car-track">
          {cars.map((car, index) => (
            <div
              key={car._id + index}
              className="car-card"
              onClick={() => handleClick(car._id)}
            >
              <div className="image-wrapper">
                <img src={car.car_image} alt={car.car_name} />
                <span className="star-badge">★</span>
              </div>
              <h3>{car.car_name}</h3>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
