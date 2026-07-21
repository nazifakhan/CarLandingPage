import { useState, useEffect } from "react";
import "../styles/Heritage.css";

export default function Heritage() {
  const [heritageItems, setHeritageItems] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/info") // adjust if your route is different
      .then((res) => res.json())
      .then((data) => setHeritageItems(data))
      .catch((err) => console.error("Error fetching heritage info:", err));
  }, []);

  return (
    <div className="heritage-section">
      <h2 className="heritage-title">Our Heritage</h2>
     <div className="heritage-grid">
  {heritageItems.map((item) => (
    <div key={item._id} className="heritage-card">
      {/* Car name heading */}
      <h2 className="heritage-heading">{item.car_name}</h2>

      {/* Image + content side by side */}
      <div className="heritage-body">
        <img src={item.car_image} alt={item.car_name} />
        <div className="heritage-content">
          <p>{item.description}</p>
        </div>
      </div>
    </div>
  ))}
</div>

    </div>
  );
}
