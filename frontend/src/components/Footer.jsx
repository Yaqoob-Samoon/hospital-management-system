import React from "react";
import { Link } from "react-router-dom";
import { DEPARTMENTS } from "../api";
import Logo from "./Logo";

const Footer = () => (
  <footer className="site-footer">
    <div className="wrap">
      <div className="footer-grid">
        <div>
          <Logo light />
          <p>Book a doctor in Karachi and skip the waiting room. Open every day, 9 AM to 5 PM.</p>
        </div>
        <div>
          <h2>Patients</h2>
          <ul>
            <li><Link to="/appointment">Book an appointment</Link></li>
            <li><Link to="/doctors">Our doctors</Link></li>
            <li><Link to="/register">Create an account</Link></li>
            <li><Link to="/login">Log in</Link></li>
            <li><Link to="/about">About ShifaCare</Link></li>
          </ul>
        </div>
        <div>
          <h2>Departments</h2>
          <ul>
            {DEPARTMENTS.slice(0, 5).map((name) => (
              <li key={name}>
                <Link to={`/appointment?department=${encodeURIComponent(name)}`}>{name}</Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <p className="footer-base">
        ShifaCare is a portfolio project by{" "}
        <a href="https://github.com/Yaqoob-Samoon">Yaqoob Samoon</a>. The hospital is fictional.
      </p>
    </div>
  </footer>
);

export default Footer;
