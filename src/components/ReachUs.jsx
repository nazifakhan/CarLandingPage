import { useState, useEffect } from "react";
import "../styles/ReachUs.css";
import { FaPhoneAlt, FaWhatsapp, FaEnvelope } from "react-icons/fa";
import { Link } from "react-router-dom";
import { BASE_URL } from "../services/api";

export default function ReachUs() {
  const [contact, setContact] = useState({ phone: "", whatsapp: "" });

  useEffect(() => {
    fetch(`${BASE_URL}/reachus`)
      .then((res) => res.json())
      .then((data) => setContact(data))
      .catch((err) => console.error("Error fetching contact info:", err));
  }, []);

  return (
    <div className="reachus-section">
      <h2 className="reachus-title">Reach Us At</h2>
      <div className="reachus-buttons">
        <a href={`tel:${contact.phone}`} className="reachus-btn phone">
          <FaPhoneAlt /> Call Us
        </a>
        <a
          href={`https://wa.me/${contact.whatsapp.replace("+", "")}`}
          target="_blank"
          rel="noopener noreferrer"
          className="reachus-btn whatsapp"
        >
          <FaWhatsapp /> WhatsApp
        </a>
        <Link to="/contact" className="reachus-btn message">
          <FaEnvelope /> Send Us Message
        </Link>
      </div>
    </div>
  );
}
