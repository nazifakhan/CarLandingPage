import '../styles/Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <h2 className="footer-logo">AUTO<span className='lux'>LUX</span></h2>
        <p className="footer-tagline">
          Curating the world's most extraordinary automotive masterpieces. 
          Where precision engineering meets uncompromised luxury.
        </p>
      </div>

      <div className="footer-links">
        <div className="footer-section">
          <h3>EXPLORE</h3>
          <ul>
            <li><a href="#collection">The Collection</a></li>
            <li><a href="#heritage">Our Heritage</a></li>
            <li><a href="/login">Admin Portal</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h3>CONNECT</h3>
          <ul>
            <li>Mon - Fri: 9am - 6pm (EST)</li>
            <li>1-800-AUTOLUX</li>
            <li><a href="mailto:concierge@autolux.com">concierge@autolux.com</a></li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2026 AutoLux Motor Group. All rights reserved.</p>
      </div>
    </footer>
  );
}
