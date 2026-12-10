import React, { useContext, useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import { Context } from "../main";

const API = "http://localhost:4000/api/v1/appointment/doctor";

const DoctorPortal = () => {
  const { isAuthenticated, admin: doctor } = useContext(Context);
  const [appointments, setAppointments] = useState([]);
  const [today, setToday] = useState("");
  const [tab, setTab] = useState("today");

  const isDoctor = isAuthenticated && doctor?.role === "Doctor";

  useEffect(() => {
    if (!isDoctor) return;
    axios
      .get(API, { withCredentials: true })
      .then(({ data }) => {
        setAppointments(data.appointments);
        setToday(data.today);
      })
      .catch(() => toast.error("Could not load appointments"));
  }, [isDoctor]);

  if (!isAuthenticated) return <Navigate to="/login" />;
  if (!isDoctor) return <Navigate to="/" />;

  const complete = async (id) => {
    try {
      const { data } = await axios.put(`${API}/${id}/complete`, {}, { withCredentials: true });
      setAppointments((all) =>
        all.map((a) => (a._id === id ? { ...a, status: "Completed" } : a))
      );
      toast.success(data.message);
    } catch (error) {
      toast.error(error.response?.data?.message || "Something went wrong");
    }
  };

  const groups = {
    today: appointments.filter((a) => a.appointment_date === today),
    upcoming: appointments.filter((a) => a.appointment_date > today),
    past: appointments.filter((a) => a.appointment_date < today),
  };

  return (
    <section className="dashboard page">
      <div className="banner">
        <div className="firstBox">
          <img src={doctor.docAvatar?.url || "/docHolder.jpg"} alt="" />
          <div className="content">
            <div>
              <p>Hello,</p>
              <h5>{`Dr. ${doctor.firstName} ${doctor.lastName}`}</h5>
            </div>
            <p>{doctor.doctorDepartment}</p>
          </div>
        </div>
        <div className="secondBox">
          <p>Patients Today</p>
          <h3>{groups.today.length}</h3>
        </div>
        <div className="thirdBox">
          <p>Still To See Today</p>
          <h3>{groups.today.filter((a) => a.status === "Accepted").length}</h3>
        </div>
      </div>
      <div className="banner">
        <div className="tabs">
          {Object.keys(groups).map((name) => (
            <button
              key={name}
              aria-pressed={tab === name}
              className={tab === name ? "active" : ""}
              onClick={() => setTab(name)}
            >
              {`${name} (${groups[name].length})`}
            </button>
          ))}
        </div>
        <table>
          <thead>
            <tr>
              <th>Date</th>
              <th>Time</th>
              <th>Patient</th>
              <th>Phone</th>
              <th>Returning</th>
              <th>Visit</th>
            </tr>
          </thead>
          <tbody>
            {groups[tab].length === 0 && (
              <tr>
                <td colSpan="6">No appointments here.</td>
              </tr>
            )}
            {groups[tab].map((a) => (
              <tr key={a._id}>
                <td>{a.appointment_date}</td>
                <td>{a.appointment_time}</td>
                <td>{`${a.firstName} ${a.lastName}`}</td>
                <td>{a.phone}</td>
                <td>{a.hasVisited ? "Yes" : "No"}</td>
                <td>
                  {a.status === "Completed" ? (
                    <span className="value-accepted">Completed</span>
                  ) : a.appointment_date > today ? (
                    "Scheduled"
                  ) : (
                    <button className="complete" onClick={() => complete(a._id)}>
                      Mark completed
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
};

export default DoctorPortal;
