import React from "react";
import AppointmentForm from "../components/AppointmentForm";

const Appointment = () => (
  <>
    <div className="page-head wrap">
      <h1>Book an appointment</h1>
      <p>Choose a doctor and a free time first, then check your details.</p>
    </div>
    <AppointmentForm />
  </>
);

export default Appointment;
