import React, { useContext, useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import { Context } from "../main";
import { API, errorText } from "../api";
import Photo from "../components/Photo";

const EMPTY = { firstName: "", lastName: "", email: "", phone: "", nic: "", dob: "", gender: "", password: "" };

const Register = () => {
  const { isAuthenticated, setIsAuthenticated } = useContext(Context);
  const [form, setForm] = useState(EMPTY);
  const [sending, setSending] = useState(false);
  const navigate = useNavigate();
  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  const handleRegister = async (e) => {
    e.preventDefault();
    setSending(true);
    try {
      // Signing up also logs the patient in
      await axios.post(`${API}/user/patient/register`, form, { withCredentials: true });
      toast.success("Account created. You can book now.");
      setIsAuthenticated(true);
      navigate("/appointment");
    } catch (error) {
      toast.error(errorText(error));
    } finally {
      setSending(false);
    }
  };

  if (isAuthenticated) return <Navigate to="/appointment" />;

  return (
    <div className="auth">
      <div className="auth-split">
      <Photo name="care.jpg" alt="A ShifaCare nurse holding a patient's hands" className="auth-photo" hideIfMissing />
      <div className="auth-panel">
        <h1>Create your account</h1>
        <p>You'll use it to book and see your appointments.</p>
        <form onSubmit={handleRegister}>
          <div className="grid-2">
            <label className="field"><span>First name</span><input value={form.firstName} onChange={set("firstName")} minLength={3} required autoComplete="given-name" /></label>
            <label className="field"><span>Last name</span><input value={form.lastName} onChange={set("lastName")} minLength={3} required autoComplete="family-name" /></label>
            <label className="field"><span>Email</span><input type="email" value={form.email} onChange={set("email")} required autoComplete="email" /></label>
            <label className="field"><span>Mobile number</span><input type="tel" inputMode="numeric" pattern="[0-9]{11}" placeholder="03001234567" value={form.phone} onChange={set("phone")} required autoComplete="tel" /><small>11 digits</small></label>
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
            <label className="field"><span>Password</span><input type="password" value={form.password} onChange={set("password")} minLength={8} required autoComplete="new-password" /><small>At least 8 characters</small></label>
          </div>
          <button className="btn btn-primary" disabled={sending}>{sending ? "Creating account…" : "Create account"}</button>
        </form>
        <p className="auth-switch">Already have an account? <Link to="/login">Log in</Link></p>
      </div>
      </div>
    </div>
  );
};

export default Register;
