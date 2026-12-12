import React, { useState } from "react";
import { Link } from "react-router-dom";
import { DEPARTMENTS } from "../api";
import { useDoctorsToday } from "../components/useDoctorsToday";

const DoctorPhoto = ({ doctor }) =>
  doctor.docAvatar?.url ? (
    <img className="doctor-photo" src={doctor.docAvatar.url} alt="" loading="lazy" />
  ) : (
    <div className="doctor-photo doctor-photo-empty" aria-hidden="true">
      {doctor.firstName[0]}
      {doctor.lastName[0]}
    </div>
  );

// Profiles of every doctor, with their next free time today
const Doctors = () => {
  const { rows, failed, today } = useDoctorsToday();
  const [department, setDepartment] = useState("All");

  const shown = (rows || []).filter((r) => department === "All" || r.doctor.doctorDepartment === department);
  const used = DEPARTMENTS.filter((d) => (rows || []).some((r) => r.doctor.doctorDepartment === d));

  return (
    <>
      <div className="page-head wrap">
        <h1>Our doctors</h1>
        <p>Choose a doctor to book with them. The time shown is their next free slot today.</p>
      </div>
      <section className="section" style={{ paddingTop: 36 }}>
        <div className="wrap">
          {used.length > 1 && (
            <div className="filter-row" role="group" aria-label="Filter by department">
              {["All", ...used].map((name) => (
                <button key={name} aria-pressed={department === name} onClick={() => setDepartment(name)}>
                  {name}
                </button>
              ))}
            </div>
          )}
          {failed && <p className="slots-note">Doctors couldn't be loaded. Refresh the page to try again.</p>}
          {!failed && rows === null && <p className="slots-note">Loading doctors…</p>}
          {rows && rows.length === 0 && <p className="slots-note">No doctors have been added yet.</p>}
          <ul className="doctor-grid">
            {shown.map(({ doctor, slots }) => {
              const link = slots.length
                ? `/appointment?doctor=${doctor._id}&date=${today}&time=${slots[0]}`
                : `/appointment?doctor=${doctor._id}`;
              return (
                <li className="doctor-card" key={doctor._id}>
                  <Link to={link}>
                    <DoctorPhoto doctor={doctor} />
                    <h3>Dr. {doctor.firstName} {doctor.lastName}</h3>
                    <p>{doctor.doctorDepartment}</p>
                    <p className="doctor-next">{slots.length ? `Next free today at ${slots[0]}` : "Book for another day"}</p>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
    </>
  );
};

export default Doctors;
