import React from "react";
import { Link } from "react-router-dom";
import Hours from "../components/Hours";
import Photo from "../components/Photo";

const AboutUs = () => (
  <>
    <div className="page-head wrap">
      <h1>About ShifaCare</h1>
      <p>
        Shifa means healing in Urdu. ShifaCare is a hospital in Karachi built around one idea: patients
        should know their appointment time before they leave home.
      </p>
    </div>
    <section className="section" style={{ paddingTop: 40 }}>
      <div className="wrap photo-split" style={{ marginBottom: 56 }}>
        <Photo name="karachi.jpg" alt="Karachi, the city ShifaCare serves" />
        <div className="prose">
          <h2 style={{ marginTop: 0 }}>Made for families in Karachi</h2>
          <p>
            Long queues and unclear waiting times make a hospital visit harder than it needs to be. ShifaCare shows
            every free slot online, so you can plan your day around your appointment.
          </p>
        </div>
      </div>
      <div className="wrap">
      <div className="prose">
        <h2>What you can do online</h2>
        <ul>
          <li>Book a free 30-minute slot with a doctor in any of nine departments.</li>
          <li>See which doctors still have time today, right on the home page.</li>
          <li>Message the front desk with questions before you visit.</li>
        </ul>
        <h2>Opening hours</h2>
        <Hours />
        <p className="aside-note">
          ShifaCare is a fictional hospital made for a portfolio project. Please don't book real medical care here.
        </p>
        <p>
          <Link className="btn btn-primary" to="/appointment">Book an appointment</Link>
        </p>
      </div>
      </div>
    </section>
  </>
);

export default AboutUs;
