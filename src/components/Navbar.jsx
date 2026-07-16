import { useState } from "react";
import { NavLink } from "react-router-dom";
import { Menu, X, Church } from "lucide-react";

import "../styles/navbar.css";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Ministries", path: "/ministries" },
  { name: "Sermons", path: "/sermons" },
  { name: "Events", path: "/events" },
  { name: "Gallery", path: "/gallery" },
  { name: "Contact", path: "/contact" },
];

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <header className="navbar">
      <div className="navbar__topbar">
        <div className="container navbar__topbar-content">
          <p>Sunday Worship: 8:00 AM & 10:30 AM</p>

          <a href="tel:+233200000000">
            Call us: +233 20 000 0000
          </a>
        </div>
      </div>

      <div className="container navbar__main">
        <NavLink
          to="/"
          className="navbar__brand"
          onClick={closeMenu}
          aria-label="Grace Community Church home"
        >
          <span className="navbar__logo">
            <Church size={28} strokeWidth={1.8} />
          </span>

          <span className="navbar__brand-text">
            <strong>Destiny International</strong>
            <small>Church</small>
          </span>
        </NavLink>

        <nav
          className={`navbar__nav ${
            isMenuOpen ? "navbar__nav--open" : ""
          }`}
          aria-label="Main navigation"
        >
          <ul className="navbar__links">
            {navLinks.map((link) => (
              <li key={link.path}>
                <NavLink
                  to={link.path}
                  end={link.path}
                  onClick={closeMenu}
                  className={({ isActive }) =>
                    isActive
                      ? "navbar__link navbar__link--active"
                      : "navbar__link"
                  }
                >
                  {link.name}
                </NavLink>
              </li>
            ))}
          </ul>

          {/* <NavLink
            to="/contact"
            className="navbar__cta"
            onClick={closeMenu}
          >
            Visit Us
          </NavLink> */}
        </nav>

        <button
          className="navbar__toggle"
          type="button"
          aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isMenuOpen}
          onClick={() => setIsMenuOpen((previousState) => !previousState)}
        >
          {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>
    </header>
  );
}

export default Navbar;