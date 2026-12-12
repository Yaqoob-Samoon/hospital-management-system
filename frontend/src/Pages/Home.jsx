import React from "react";
import { Link } from "react-router-dom";
import OpenToday from "../components/OpenToday";
import Departments from "../components/Departments";
import HowItWorks from "../components/HowItWorks";
import MessageForm from "../components/MessageForm";
import Photo from "../components/Photo";

const Home = () => (
  <>
    <section className="hero">
      <div className="wrap">
        <div>
          <h1>Healing, close to home in Karachi.</h1>
          <p className="hero-lead">
            Choose a doctor, pick a free 30-minute slot and know your appointment time before you leave home.
          </p>
          <div className="hero-actions">
            <Link className="btn btn-primary" to="/appointment">Book an appointment</Link>
            <Link className="btn btn-quiet" to="/doctors">Meet our doctors</Link>
          </div>
          <ul className="hero-facts">
            <li><strong>9</strong> departments</li>
            <li>Open <strong>every day</strong>, 9 to 5</li>
          </ul>
        </div>
        <div className="arch">
          <Photo
            name="hero.jpg"
            alt="A ShifaCare doctor talking with a patient"
            className="arch-photo"
            emptyClass="arch-empty"
          />
        </div>
      </div>
    </section>
    <OpenToday />
    <Departments />
    <HowItWorks />
    <MessageForm />
  </>
);

export default Home;
