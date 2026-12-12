import React, { useContext, useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import { Context } from "../main";
import { API, errorText } from "../api";
import Photo from "../components/Photo";

const Login = () => {
  const { isAuthenticated, setIsAuthenticated } = useContext(Context);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [sending, setSending] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setSending(true);
    try {
      await axios.post(`${API}/user/login`, { email, password, role: "Patient" }, { withCredentials: true });
      toast.success("Welcome back.");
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
      <div className="auth-panel narrow">
        <h1>Log in</h1>
        <p>Use the email you signed up with.</p>
        <form onSubmit={handleLogin}>
          <label className="field"><span>Email</span><input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required autoComplete="email" /></label>
          <label className="field"><span>Password</span><input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required autoComplete="current-password" /></label>
          <button className="btn btn-primary" disabled={sending}>{sending ? "Logging in…" : "Log in"}</button>
        </form>
        <p className="auth-switch">New to ShifaCare? <Link to="/register">Create an account</Link></p>
      </div>
      </div>
    </div>
  );
};

export default Login;
