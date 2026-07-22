import { useState, useEffect, useRef } from "react";
import "../styles/Counter.css";
import { BASE_URL } from "../services/api";

export default function Counter() {
  const [counters, setCounters] = useState([]);
  const [visible, setVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    fetch(`${BASE_URL}/counters`)
      .then((res) => res.json())
      .then((data) => setCounters(data))
      .catch((err) => console.error("Error fetching counters:", err));
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setVisible(true);
        }
      },
      { threshold: 0.3 }
    );
    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }
    return () => {
      if (sectionRef.current) observer.unobserve(sectionRef.current);
    };
  }, []);

  return (
    <div className="counter-section" ref={sectionRef}>
      {counters.map((counter) => (
        <div key={counter.name} className="counter-card">
          {visible && <AnimatedNumber value={counter.value} />}
          <p className="counter-label">{formatLabel(counter.name)}</p>
        </div>
      ))}
    </div>
  );
}

// Helper to format labels nicely
function formatLabel(name) {
  if (name === "carsSold") return "Cars Sold";
  if (name === "yearsHeritage") return "Years of Heritage";
  if (name === "happyCustomers") return "Happy Customers";
  return name; // fallback: show raw name
}

function AnimatedNumber({ value }) {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    let start = 0;
    const duration = 1000; // 2 seconds
    const step = Math.ceil(value / 20); // divide into ~20 steps
    const timer = setInterval(() => {
      start += step;
      if (start >= value) {
        start = value;
        clearInterval(timer);
      }
      setDisplayValue(start);
    }, duration / 10); // run 20 steps over duration

    return () => clearInterval(timer);
  }, [value]);

  return <h2 className="counter-number">{displayValue}+</h2>;
}
