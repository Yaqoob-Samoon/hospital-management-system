import React, { useContext, useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import { Context } from "../main";
import { API, errorText } from "../api";
import StatusPill from "./StatusPill";

const TABS = { today: "Today", upcoming: "Upcoming", past: "Past" };

const DoctorPortal = () => {
  const { isAuthenticated, admin: doctor } = useContext(Context);
  const [appointments, setAppointments] = useState([]);
  const [today, setToday] = useState("");
  const [tab, setTab] = useState("today");

  const isDoctor = isAuthenticated && doctor?.role === "Doctor";

  useEffect(() => {
    if (!isDoctor) return;
    axios
      .get(`${API}/appointment/doctor`, { withCredentials: true })
      .then(({ data }) => {
        setAppointments(data.appointments);
        setToday(data.today);
      })
      .catch(() => toast.error("Your schedule couldn't be loaded. Refresh to try again."));
  }, [isDoctor]);

  if (!isAuthenticated) return <Navigate to="/login" />;
  if (!isDoctor) return <Navigate to="/" />;

  const complete = async (id) => {
    try {
      const { data } = await axios.put(`${API}/appointment/doctor/${id}/complete`, {}, { withCredentials: true });
      setAppointments((all) => all.map((a) => (a._id === id ? { ...a, status: "Completed" } : a)));
      toast.success(data.message);
    } catch (error) {
      toast.error(errorText(error));
    }
  };

  const groups = {
    today: appointments.filter((a) => a.appointment_date === today),
    upcoming: appointments.filter((a) => a.appointment_date > today),
    past: appointments.filter((a) => a.appointment_date < today),
  };
  const left = groups.today.filter((a) => a.status === "Accepted").length;

  return (
    <section className="page">
      <div className="page-title">
        <div>
          <h1>My schedule</h1>
          <p>Accepted appointments for Dr. {doctor.firstName} {doctor.lastName}, {doctor.doctorDepartment}.</p>
        </div>
      </div>

      <dl className="stats panel">
        <div><dt>Patients today</dt><dd>{groups.today.length}</dd></div>
        <div className="stat-alert"><dt>Still to see today</dt><dd>{left}</dd></div>
        <div><dt>Upcoming</dt><dd>{groups.upcoming.length}</dd></div>
        <div><dt>Seen so far</dt><dd>{appointments.filter((a) => a.status === "Completed").length}</dd></div>
      </dl>

      <div className="panel">
        <div className="tabs" role="group" aria-label="Show appointments">
          {Object.entries(TABS).map(([key, label]) => (
            <button key={key} aria-pressed={tab === key} onClick={() => setTab(key)}>
              {label}
              <span>{groups[key].length}</span>
            </button>
          ))}
        </div>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>When</th>
                <th>Patient</th>
                <th>Returning</th>
                <th>Visit</th>
              </tr>
            </thead>
            <tbody>
              {groups[tab].map((a) => (
                <tr key={a._id}>
                  <td className="when">
                    {a.appointment_time}
                    <small>{a.appointment_date}</small>
                  </td>
                  <td>
                    <strong>{a.firstName} {a.lastName}</strong>
                    <small>{a.phone}</small>
                  </td>
                  <td>{a.hasVisited ? "Yes" : "No"}</td>
                  <td>
                    {a.status === "Completed" ? (
                      <StatusPill status="Completed" />
                    ) : a.appointment_date > today ? (
                      <StatusPill status="Accepted" />
                    ) : (
                      <button className="btn btn-primary btn-small" onClick={() => complete(a._id)}>
                        Mark as seen
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {groups[tab].length === 0 && (
            <p className="empty">
              {tab === "today" ? "No patients today. Accepted bookings will appear here." : `No ${TABS[tab].toLowerCase()} appointments.`}
            </p>
          )}
        </div>
      </div>
    </section>
  );
};

export default DoctorPortal;
