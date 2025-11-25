import { useState } from "react";
import { NavLink } from "react-router-dom";
import { Menu, X } from "lucide-react";
import "./Navbar.css";   // Import external CSS

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const activeClassName =
    "text-[#B76E79] font-bold underline underline-offset-4";

  const navLinks = [
    { name: "Menu", path: "/menu" },
    { name: "About", path: "/about" },
  ];

  const dropdownLinks = [
    { name: "Action", path: "/action-1" },
    { name: "Another Action", path: "/action-2" },
    { name: "Something", path: "/action-3" },
    { name: "Separated Link", path: "/action-4" },
  ];

  const rightLinks = [
    { name: "Home", path: "/Home" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <nav className="navbar-wrapper">
      <div className="navbar-container">
        
        {/* Logo */}
        <h1 className="navbar-logo">
          Cake<span className="logo-accent"> N' Bake </span>
        </h1>

        {/* Desktop Menu */}
        <ul className="nav-desktop">
          {navLinks.map((link) => (
            <li key={link.name}>
              <NavLink
                to={link.path}
                className={({ isActive }) =>
                  isActive ? `${activeClassName} nav-link-active` : "nav-link"
                }
              >
                {link.name}
              </NavLink>
            </li>
          ))}

          {rightLinks.map((link) => (
            <li key={link.name}>
              <NavLink
                className={({ isActive }) =>
                  isActive ? activeClassName : "nav-link"
                }
                to={link.path}
              >
                {link.name}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* Mobile Menu Icon */}
        <div className="nav-mobile-icon" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={32} className="icon" /> : <Menu size={32} className="icon" />}
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`nav-mobile-menu ${isOpen ? "open" : ""}`}>
        <ul className="mobile-list">

          {navLinks.map((link) => (
            <li key={link.name}>
              <NavLink
                to={link.path}
                onClick={() => setIsOpen(false)}
                className="mobile-link"
              >
                {link.name}
              </NavLink>
            </li>
          ))}

          <details className="mobile-dropdown">
            <summary>Dropdown ▾</summary>
            <ul>
              {dropdownLinks.map((link) => (
                <li key={link.name}>
                  <NavLink
                    to={link.path}
                    onClick={() => setIsOpen(false)}
                    className="mobile-link"
                  >
                    {link.name}
                  </NavLink>
                </li>
              ))}
            </ul>
          </details>

          {rightLinks.map((link) => (
            <li key={link.name}>
              <NavLink
                to={link.path}
                onClick={() => setIsOpen(false)}
                className="mobile-link"
              >
                {link.name}
              </NavLink>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
