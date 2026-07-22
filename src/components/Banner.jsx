import '../styles/Banner.css'
import { useState, useEffect } from 'react';
import { BASE_URL } from '../services/api';

export default function Banner() {
  const [banners, setBanners] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  // Fetch banners from backend API
  useEffect(() => {
    fetch(`${BASE_URL}/banners`)
      .then((res) => res.json())
      .then((data) => setBanners(data))
      .catch((err) => console.error('Error fetching banners:', err));
  }, []);

  // Auto-play fade carousel
  useEffect(() => {
    if (banners.length === 0) return;
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) =>
        prevIndex === banners.length - 1 ? 0 : prevIndex + 1
      );
    }, 4000);
    return () => clearInterval(interval);
  }, [banners]);

  if (banners.length === 0) {
    return null; // or a loading spinner
  }

  return (
    <div className="banner">
      {banners.map((banner, index) => (
        <div
          key={banner._id}
          className={`banner-slide ${index === currentIndex ? "active" : ""}`}
          style={{ backgroundImage: `url(${banner.banner_image})` }}
        >
          <div className="banner-text">
            <h2>{banner.banner_text}</h2>
          </div>
        </div>
      ))}
    </div>
  );
}
