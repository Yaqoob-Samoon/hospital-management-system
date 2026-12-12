import React, { useContext, useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import { Context } from "../main";
import { API, clinicToday, errorText } from "../api";

const FILTERS = ["Pending", "Accepted", "Completed", "Rejected", "All"];

const Dashboard = () => {
  const { isAuthenticated, admin } = useContext(Context);
  const [appointments, setAppointments] = useState([]);
  const [doctorCount, setDoctorCount] = useState(0);
  const [filter, setFilter] = useState("Pending");
  const today = clinicToday();

  useEffect(() => {
    axios
      .get(`${API}/appointment/getall`, { withCredentials: true })
      .then(({ data }) => setAppointments(data.appointments))
      .catch(() => setAppointments([]));
    axios
      .get(`${API}/user/doctors`)
      .then(({ data }) => setDoctorCount(data.doctors.length))
      .catch(() => setDoctorCount(0));
  }, []);

  const handleUpdateStatus = async (id, status) => {
    try {
      const { data } = await axios.put(`${API}/appointment/update/${id}`, { status }, { withCredentials: true });
      setAppointments((all) => all.map((a) => (a._id === id ? { ...a, status } : a)));
      toast.success(data.message);
    } catch (error) {
      toast.error(errorText(error));
    }
  };

  if (!isAuthenticated) return <Navigate to="/login" />;

  const day = (a) => String(a.appointment_date).slice(0, 10);
  const count = (status) => appointments.filter((a) => a.status === status).length;
  const shown = appointments
    .filter((a) => filter === "All" || a.status === filter)
    .sort((a, b) => `${day(a)} ${a.appointment_time || ""}`.localeCompare(`${day(b)} ${b.appointment_time || ""}`));

  return (
    <section className="page">
      <div className="page-title">
        <div>
          <h1>Appointments</h1>
          <p>Hello {admin?.firstName}. Accept or reject new requests here.</p>
        </div>
      </div>

      <dl className="stats panel">
        <div className="stat-alert"><dt>Waiting for you</dt><dd>{count("Pending")}</dd></div>
        <div><dt>Today</dt><dd>{appointments.filter((a) => day(a) === today && a.status !== "Rejected").length}</dd></div>
        <div><dt>Doctors</dt><dd>{doctorCount}</dd></div>
        <div><dt>All appointments</dt><dd>{appointments.length}</dd></div>
      </dl>

      <div className="panel">
        <div className="tabs" role="group" aria-label="Filter by status">
          {FILTERS.map((name) => (
            <button key={name} aria-pressed={filter === name} onClick={() => setFilter(name)}>
              {name}
              <span>{name === "All" ? appointments.length : count(name)}</span>
            </button>
          ))}
        </div>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Patient</th>
                <th>When</th>
                <th>Doctor</th>
                <th>Returning</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {shown.map((a) => (
                <tr key={a._id}>
                  <td>
                    <strong>{a.firstName} {a.lastName}</strong>
                    <small>{a.phone}</small>
                  </td>
                  <td className="when">
                    {day(a)} {a.appointment_time || ""}
                    {day(a) === today && <small>Today</small>}
                  </td>
                  <td>
                    Dr. {a.doctor.firstName} {a.doctor.lastName}
                    <small>{a.department}</small>
                  </td>
                  <td>{a.hasVisited ? "Yes" : "No"}</td>
                  <td>
                    <select
                      aria-label={`Status for ${a.firstName} ${a.lastName}`}
                      className={`status-select pill-${a.status}`}
                      value={a.status}
                      disabled={a.status === "Completed"}
                      onChange={(e) => handleUpdateStatus(a._id, e.target.value)}
                    >
                      <option value="Pending">Pending</option>
                      <option value="Accepted">Accepted</option>
                      <option value="Rejected">Rejected</option>
                      {a.status === "Completed" && <option value="Completed">Completed</option>}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {shown.length === 0 && (
            <p className="empty">
              {filter === "Pending" ? "No requests are waiting. New bookings will show up here." : `No ${filter.toLowerCase()} appointments.`}
            </p>
          )}
        </div>
      </div>
    </section>
  );
};

export default Dashboard;
