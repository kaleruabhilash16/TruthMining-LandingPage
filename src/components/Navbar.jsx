import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import "../styles.css";
import "./Navbar.css";
import logo from "../assets/gallery/logo.png";

const services = [
  { name: "Health Claim Investigation", slug: "health" },
  { name: "Death & Personal Accident", slug: "death" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="navbar-wrapper">
      <div className="navbar">
        <div className="logo">
          <NavLink to="/">
            <img src={logo} alt="TruthMining Logo" className="site-logo" />
          </NavLink>
        </div>

        <div className="spacer" />

        <div className="nav-group">
          <nav className={`nav-links ${mobileOpen ? "open" : ""}`}>
            <NavLink to="/" end>
              Home
            </NavLink>
            <NavLink to="/about">About Us</NavLink>

            <div
              className="dropdown"
              onMouseEnter={() => setOpen(true)}
              onMouseLeave={() => setOpen(false)}
            >
              <button className="dropbtn">
                Services <span className="arrow">▾</span>
              </button>
              {open && (
                <ul className="dropdown-content">
                  {services.map((s) => (
                    <li key={s.slug}>
                      <NavLink to={`/services#${s.slug}`}>{s.name}</NavLink>
                    </li>
                  ))}
                  <li>
                    <NavLink to="/services">All Services</NavLink>
                  </li>
                </ul>
              )}
            </div>
            <NavLink to="/gallery">Gallery</NavLink>
            <NavLink to="/clients">Clients</NavLink>
            <NavLink to="/faq">FAQ</NavLink>
            <NavLink to="/contact">Contact</NavLink>
          </nav>

          <button
            className="mobile-toggle"
            aria-label="Toggle menu"
            onClick={() => setMobileOpen((v) => !v)}
          >
            ☰
          </button>
        </div>
      </div>
    </header>
  );
}
