import React from "react";
import { Link } from "react-router-dom";
import OpenToday from "../components/OpenToday";
import Departments from "../components/Departments";
import HowItWorks from "../components/HowItWorks";
import MessageForm from "../components/MessageForm";

const Home = () => (
  <>
    <section className="hero">
      <div className="wrap">
        <div>
          <h1>See a doctor today, not after a long wait.</h1>
          <p className="hero-lead">
            Choose a department, pick a free 30-minute slot and ShifaCare's front desk will confirm it.
          </p>
          <div className="hero-actions">
            <Link className="btn btn-primary" to="/appointment">Book an appointment</Link>
            <Link className="btn btn-quiet" to="/register">Create an account</Link>
          </div>
          <ul className="hero-facts">
            <li><strong>9</strong> departments</li>
            <li>Open <strong>every day</strong></li>
            <li><strong>Karachi</strong>, Pakistan</li>
          </ul>
        </div>
        <OpenToday />
      </div>
    </section>
    <Departments />
    <HowItWorks />
    <MessageForm />
  </>
);

export default Home;
