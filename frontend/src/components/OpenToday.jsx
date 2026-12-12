import React from "react";
import { Link } from "react-router-dom";
import { useDoctorsToday } from "./useDoctorsToday";
import Avatar from "./Avatar";

const MAX_DOCTORS = 4;
const SLOTS_SHOWN = 3;

// Light board of doctors with free time today, built from the booking API
const OpenToday = () => {
  const { rows, failed, today } = useDoctorsToday();

  // Doctors with free time first
  const shown = rows
    ? [...rows].sort((a, b) => (b.slots.length > 0) - (a.slots.length > 0)).slice(0, MAX_DOCTORS)
    : null;

  const dateLabel = new Date(`${today}T12:00:00`).toLocaleDateString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });

  return (
    <div className="board-band wrap">
      <section className="board" aria-labelledby="board-title">
        <div className="board-head">
          <h2 id="board-title">
            <span className="board-live" aria-hidden="true" />
            Open today
          </h2>
          <p>{dateLabel}</p>
        </div>

        {failed && <p className="board-empty">Today's times couldn't be loaded. Refresh the page to try again.</p>}
        {!failed && shown === null && <p className="board-empty">Checking today's free times…</p>}
        {shown && shown.length === 0 && (
          <p className="board-empty">No doctors have been added yet. They'll appear here with their free times.</p>
        )}

        {shown && shown.length > 0 && (
          <ul className="board-list">
            {shown.map(({ doctor, slots }) => (
              <li className="board-row" key={doctor._id}>
                <Avatar person={doctor} size={48} />
                <p className="board-doc">
                  Dr. {doctor.firstName} {doctor.lastName}
                  <span>{doctor.doctorDepartment}</span>
                </p>
                {slots.length > 0 ? (
                  <div className="board-slots">
                    {slots.slice(0, SLOTS_SHOWN).map((slot) => (
                      <Link
                        key={slot}
                        to={`/appointment?doctor=${doctor._id}&date=${today}&time=${slot}`}
                        aria-label={`Book Dr. ${doctor.lastName} at ${slot} today`}
                      >
                        {slot}
                      </Link>
                    ))}
                  </div>
                ) : (
                  <p className="board-full">Fully booked today</p>
                )}
              </li>
            ))}
          </ul>
        )}

        <p className="board-foot">
          Pick a time to book it, <Link to="/doctors">see all doctors</Link> or <Link to="/appointment">choose another day</Link>.
        </p>
      </section>
    </div>
  );
};

export default OpenToday;
