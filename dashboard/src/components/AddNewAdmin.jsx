import React, { useContext, useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import { Context } from "../main";
import { API, errorText } from "../api";

const EMPTY = { firstName: "", lastName: "", email: "", phone: "", nic: "", dob: "", gender: "", password: "" };

const AddNewAdmin = () => {
  const { isAuthenticated } = useContext(Context);
  const [form, setForm] = useState(EMPTY);
  const [sending, setSending] = useState(false);
  const navigate = useNavigate();
  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    try {
      await axios.post(`${API}/user/admin/addnew`, form, { withCredentials: true });
      toast.success(`${form.firstName} can now log in as an admin.`);
      navigate("/");
    } catch (error) {
      toast.error(errorText(error));
    } finally {
      setSending(false);
    }
  };

  if (!isAuthenticated) return <Navigate to="/login" />;

  return (
    <section className="page">
      <div className="page-title">
        <div>
          <h1>Add an admin</h1>
          <p>Admins can accept appointments, add doctors and read messages.</p>
        </div>
      </div>
      <div className="panel panel-pad form-panel">
        <form onSubmit={handleSubmit}>
          <div className="grid-2">
            <label className="field"><span>First name</span><input value={form.firstName} onChange={set("firstName")} minLength={3} required /></label>
            <label className="field"><span>Last name</span><input value={form.lastName} onChange={set("lastName")} minLength={3} required /></label>
            <label className="field"><span>Email</span><input type="email" value={form.email} onChange={set("email")} required /></label>
            <label className="field"><span>Mobile number</span><input type="tel" inputMode="numeric" pattern="[0-9]{11}" value={form.phone} onChange={set("phone")} required /><small>11 digits</small></label>
            <label className="field"><span>CNIC</span><input inputMode="numeric" pattern="[0-9]{13}" value={form.nic} onChange={set("nic")} required /><small>13 digits, no dashes</small></label>
            <label className="field"><span>Date of birth</span><input type="date" value={form.dob} onChange={set("dob")} required /></label>
            <label className="field">
              <span>Gender</span>
              <select value={form.gender} onChange={set("gender")} required>
                <option value="">Choose</option>
                <option>Male</option>
                <option>Female</option>
              </select>
            </label>
            <label className="field"><span>Password</span><input type="password" value={form.password} onChange={set("password")} minLength={8} required autoComplete="new-password" /><small>At least 8 characters. Share it with them privately.</small></label>
          </div>
          <div className="form-actions">
            <button className="btn btn-primary" disabled={sending}>{sending ? "Adding…" : "Add admin"}</button>
          </div>
        </form>
      </div>
    </section>
  );
};

export default AddNewAdmin;
