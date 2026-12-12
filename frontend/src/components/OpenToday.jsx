import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { API, clinicToday } from "../api";
import Avatar from "./Avatar";

const MAX_DOCTORS = 4;
const SLOTS_SHOWN = 3;

// Live board of doctors with free time today, built from the booking API
const OpenToday = () => {
  const [rows, setRows] = useState(null); // null = loading
  const [failed, setFailed] = useState(false);
  const today = clinicToday();

  useEffect(() => {
    let ignore = false;
    const load = async () => {
      try {
        const { data } = await axios.get(`${API}/user/doctors`);
        const doctors = data.doctors.slice(0, MAX_DOCTORS);
        const withSlots = await Promise.all(
          doctors.map(async (doctor) => {
            const res = await axios.get(`${API}/appointment/slots`, {
              params: { doctorId: doctor._id, date: today },
            });
            return { doctor, slots: res.data.slots };
          })
        );
        // Doctors with free time first
        withSlots.sort((a, b) => (b.slots.length > 0) - (a.slots.length > 0));
        if (!ignore) setRows(withSlots);
      } catch {
        if (!ignore) setFailed(true);
      }
    };
    load();
    return () => {
      ignore = true;
    };
  }, [today]);

  const dateLabel = new Date(`${today}T12:00:00`).toLocaleDateString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });

  return (
    <section className="board" aria-labelledby="board-title">
      <div className="board-head">
        <h2 id="board-title">
          <span className="board-live" aria-hidden="true" />
          Open today
        </h2>
        <p>{dateLabel}</p>
      </div>

      {failed && <p className="board-empty">Today's times couldn't be loaded. Refresh the page to try again.</p>}
      {!failed && rows === null && <p className="board-empty">Checking today's free times…</p>}
      {rows && rows.length === 0 && (
        <p className="board-empty">No doctors have been added yet. They'll appear here with their free times.</p>
      )}

      {rows && rows.length > 0 && (
        <ul className="board-list">
          {rows.map(({ doctor, slots }) => (
            <li className="board-row" key={doctor._id}>
              <Avatar person={doctor} size={46} />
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
        Pick a time to book it, or <Link to="/appointment">choose another day</Link>.
      </p>
    </section>
  );
};

export default OpenToday;
