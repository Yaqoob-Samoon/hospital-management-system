import React from "react";

// Matches the slots the API offers (backend/utils/slots.js)
const Hours = () => (
  <ul className="hours">
    <li><span>Every day</span><span>9:00 AM – 5:00 PM</span></li>
    <li><span>Break</span><span>1:00 PM – 2:00 PM</span></li>
    <li><span>Appointment length</span><span>30 minutes</span></li>
  </ul>
);

export default Hours;
