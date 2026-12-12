import React, { useContext, useEffect, useState } from "react";
import { Link, Navigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import { Context } from "../main";
import { API, errorText } from "../api";
import Avatar from "./Avatar";

const Doctors = () => {
  const [doctors, setDoctors] = useState([]);
  const { isAuthenticated } = useContext(Context);

  useEffect(() => {
    axios
      .get(`${API}/user/doctors/details`, { withCredentials: true })
      .then(({ data }) => setDoctors(data.doctors))
      .catch((error) => toast.error(errorText(error)));
  }, []);

  if (!isAuthenticated) return <Navigate to="/login" />;

  return (
    <section className="page">
      <div className="page-title">
        <div>
          <h1>Doctors</h1>
          <p>{doctors.length} doctors can take appointments.</p>
        </div>
        <Link className="btn btn-primary" to="/doctor/addnew">Add a doctor</Link>
      </div>
      <div className="panel table-wrap">
        <table>
          <thead>
            <tr>
              <th>Doctor</th>
              <th>Email</th>
              <th>Phone</th>
              <th>CNIC</th>
            </tr>
          </thead>
          <tbody>
            {doctors.map((d) => (
              <tr key={d._id}>
                <td>
                  <div className="person">
                    <Avatar person={d} size={40} />
                    <div>
                      <strong>Dr. {d.firstName} {d.lastName}</strong>
                      <small>{d.doctorDepartment}</small>
                    </div>
                  </div>
                </td>
                <td>{d.email}</td>
                <td>{d.phone}</td>
                <td>{d.nic}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {doctors.length === 0 && <p className="empty">No doctors yet. Add one so patients can book.</p>}
      </div>
    </section>
  );
};

export default Doctors;
