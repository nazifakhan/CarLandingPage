import '../styles/Footer.css'
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-brand">
          <h2 className="footer-logo">AUTO<span className='lux'>LUX</span></h2>
          <p className="footer-tagline">
            Curating the world's most extraordinary automotive masterpieces.
            Where precision engineering meets uncompromised luxury.
          </p>
        </div>

        <div className="footer-links">
          <div className="footer-section">
            <h3>DISCOVER</h3>
            <ul>
              <li><Link to="/collection">The Collection</Link></li>
              <li><Link to="/heritage">Our Heritage</Link></li>
              <li><Link to="/contactus">Contact our concierge</Link></li>
            </ul>
          </div>

          <div className="footer-section">
            <h3>THE AUTOLUX EXPERIENCE</h3>
            <ul>
              <li>Personalized vehicle consultations</li>
              <li>Private viewings by appointment</li>
              <li>Mon - Fri: 9am - 6pm (EST)</li>
            </ul>
          </div>

          <div className="footer-section">
            <h3>CONCIERGE</h3>
            <ul>
              <li>1-800-AUTOLUX</li>
              <li><a href="mailto:concierge@autolux.com">concierge@autolux.com</a></li>
              <li><Link to="/contactus">Send us an enquiry</Link></li>
            </ul>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2026 AutoLux Motor Group. All rights reserved.</p>
      </div>
    </footer>
  );
}
