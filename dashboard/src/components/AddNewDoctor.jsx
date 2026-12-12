import React, { useContext, useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import { Context } from "../main";
import { API, DEPARTMENTS, errorText } from "../api";

const EMPTY = { firstName: "", lastName: "", email: "", phone: "", nic: "", dob: "", gender: "", password: "", doctorDepartment: "" };

const AddNewDoctor = () => {
  const { isAuthenticated } = useContext(Context);
  const [form, setForm] = useState(EMPTY);
  const [photo, setPhoto] = useState(null);
  const [preview, setPreview] = useState("");
  const [sending, setSending] = useState(false);
  const navigate = useNavigate();
  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  const handlePhoto = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setPhoto(file);
    setPreview(URL.createObjectURL(file));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!photo) {
      toast.error("Add a photo of the doctor. Patients see it when booking.");
      return;
    }
    setSending(true);
    try {
      const data = new FormData();
      Object.entries(form).forEach(([key, value]) => data.append(key, value));
      data.append("docAvatar", photo);
      await axios.post(`${API}/user/doctor/addnew`, data, { withCredentials: true });
      toast.success(`Dr. ${form.lastName} added. They can log in with Doctor selected.`);
      navigate("/doctors");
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
          <h1>Add a doctor</h1>
          <p>Patients can book them as soon as they're added.</p>
        </div>
      </div>
      <div className="panel panel-pad form-panel">
        <form onSubmit={handleSubmit}>
          <div className="photo-pick">
            {preview ? (
              <img className="avatar" src={preview} alt="Chosen photo" />
            ) : (
              <span className="avatar avatar-initials" aria-hidden="true">Dr</span>
            )}
            <label className="field">
              <span>Photo</span>
              <input type="file" accept="image/png,image/jpeg,image/webp" onChange={handlePhoto} />
              <small>PNG, JPG or WebP</small>
            </label>
          </div>
          <label className="field">
            <span>Department</span>
            <select value={form.doctorDepartment} onChange={set("doctorDepartment")} required>
              <option value="">Choose a department</option>
              {DEPARTMENTS.map((name) => <option key={name}>{name}</option>)}
            </select>
          </label>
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
            <button className="btn btn-primary" disabled={sending}>{sending ? "Adding…" : "Add doctor"}</button>
          </div>
        </form>
      </div>
    </section>
  );
};

export default AddNewDoctor;
