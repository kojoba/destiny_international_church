import { Link } from "react-router-dom";
import {
  Church,
  Clock3,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import {
  FaFacebookF,
  FaInstagram,
  FaYoutube,
} from "react-icons/fa";

import "../styles/footer.css";

const quickLinks = [
  { name: "About Us", path: "/about" },
  { name: "Ministries", path: "/ministries" },
  { name: "Sermons", path: "/sermons" },
  { name: "Events", path: "/events" },
  { name: "Gallery", path: "/gallery" },
  { name: "Contact", path: "/contact" },
];

const serviceTimes = [
  {
    day: "Sunday",
    service: "First Worship Service",
    time: "8:00 AM",
  },
  {
    day: "Sunday",
    service: "Second Worship Service",
    time: "10:30 AM",
  },
  {
    day: "Wednesday",
    service: "Bible Study & Prayer",
    time: "6:00 PM",
  },
];

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer__main">
        <div className="container footer__grid">
          <div className="footer__about">
            <Link to="/" className="footer__brand">
              <span className="footer__brand-icon">
                <Church size={29} strokeWidth={1.8} />
              </span>

              <span className="footer__brand-text">
                <strong>Grace Community</strong>
                <small>Church</small>
              </span>
            </Link>

            <p>
              A Christ-centred church committed to worship, spiritual growth,
              genuine community and serving others with the love of God.
            </p>

            <div className="footer__socials">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Visit our Facebook page"
              >
                <FaFacebookF size={18} />
              </a>

              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Visit our Instagram page"
              >
                <FaInstagram size={19} />
              </a>

              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Visit our YouTube channel"
              >
                <FaYoutube size={20} />
              </a>
            </div>
          </div>

          <div className="footer__column">
            <h3>Quick Links</h3>

            <ul className="footer__links">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link to={link.path}>{link.name}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer__column">
            <h3>Service Times</h3>

            <div className="footer__services">
              {serviceTimes.map((service) => (
                <div
                  className="footer__service"
                  key={`${service.day}-${service.time}`}
                >
                  <Clock3 size={17} />

                  <div>
                    <strong>{service.day}</strong>
                    <span>{service.service}</span>
                    <small>{service.time}</small>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="footer__column">
            <h3>Contact Us</h3>

            <ul className="footer__contact-list">
              <li>
                <MapPin size={19} />

                <span>
                  Grace Community Church
                  <br />
                  Accra, Ghana
                </span>
              </li>

              <li>
                <Phone size={19} />

                <a href="tel:+233200000000">+233 20 000 0000</a>
              </li>

              <li>
                <Mail size={19} />

                <a href="mailto:info@gracecommunity.org">
                  info@gracecommunity.org
                </a>
              </li>
            </ul>

            <Link to="/contact" className="footer__visit-link">
              Plan Your Visit
            </Link>
          </div>
        </div>
      </div>

      <div className="footer__bottom">
        <div className="container footer__bottom-content">
          <p>
            © {currentYear} Grace Community Church. All rights reserved.
          </p>

          {/* <div className="footer__legal">
            <Link to="/privacy-policy">Privacy Policy</Link>
            <Link to="/terms">Terms of Use</Link>
          </div> */}
        </div>
      </div>
    </footer>
  );
}

export default Footer;