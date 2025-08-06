// src/components/Footer.jsx
import React from "react";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="inner footer-grid">
        <div className="col">
          <h4>TruthMining</h4>
          <p>Investigating claims with integrity and clarity.</p>
        </div>
        <div className="col">
          <h4>Services</h4>
          <ul>
            <li>
              <a href="/services#health">Health Claim Investigation</a>
            </li>
            <li>
              <a href="/services#death">Death & PA</a>
            </li>
            <li>
              <a href="/services#travel">Travel Claim</a>
            </li>
          </ul>
        </div>
        <div className="col">
          <h4>Contact</h4>
          <p>Email: info@truthmining.co.in</p>
          <p>Phone: +91 98765 43210</p>
        </div>
        <div className="col">
          <h4>Follow</h4>
          <p>LinkedIn | Twitter | Instagram</p>
        </div>
      </div>
      <div className="bottom">
        <p>
          &copy; {new Date().getFullYear()} TruthMining. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
