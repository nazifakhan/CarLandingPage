import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "../styles/CarDetails.css";
import { BASE_URL } from "../services/api";

export default function CarDetails() {
  const { id } = useParams(); // get car ID from URL
  const [car, setCar] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetch(`${BASE_URL}/cars/${id}`)
      .then((res) => res.json())
      .then((data) => setCar(data))
      .catch((err) => console.error("Error fetching car:", err));
  }, [id]);

  if (!car) return <p className="loading">Loading car details...</p>;

  return (
    <div className="car-details">
          <h2 className="car-quote">"Cars are not just machines, they are stories on wheels."</h2>
  
      <div className="car-image-container">
        <img src={car.car_image} alt={car.car_name} className="car-image" />
      </div>
      <div className="car-info">
        <h2 className="car-title">{car.car_name}</h2>
        <p className="car-category">Category: {car.category_id?.category_name}</p>
        <p className="car-description">{car.description}</p>
        <p className="car-price">Price: ${car.price}</p>
        <button className="back-btn" onClick={() => navigate(-1)}>
          ← Back to Collection
        </button>
      </div>
    </div>
  );
}
