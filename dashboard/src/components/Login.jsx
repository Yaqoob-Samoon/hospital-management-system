import React, { useContext, useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import { Context } from "../main";
import { API, errorText } from "../api";
import Logo from "./Logo";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("Admin");
  const [sending, setSending] = useState(false);
  const { isAuthenticated, setIsAuthenticated, setAdmin } = useContext(Context);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setSending(true);
    try {
      const { data } = await axios.post(`${API}/user/login`, { email, password, role }, { withCredentials: true });
      toast.success(`Welcome, ${data.user.firstName}.`);
      setAdmin(data.user);
      setIsAuthenticated(true);
      navigate("/");
    } catch (error) {
      toast.error(errorText(error));
    } finally {
      setSending(false);
    }
  };

  if (isAuthenticated) return <Navigate to="/" />;

  return (
    <div className="login">
      <div className="login-side">
        <Logo light />
        <div>
          <h1>Staff dashboard</h1>
          <p>Admins approve bookings and manage doctors. Doctors see their own schedule.</p>
        </div>
        <p>Patients book on the ShifaCare website, not here.</p>
      </div>
      <div className="login-main">
        <form onSubmit={handleLogin}>
          <h2>Log in</h2>
          <fieldset className="role-switch">
            <legend className="visually-hidden">I am</legend>
            {["Admin", "Doctor"].map((r) => (
              <label key={r}>
                <input type="radio" name="role" value={r} checked={role === r} onChange={() => setRole(r)} />
                {r}
              </label>
            ))}
          </fieldset>
          <label className="field"><span>Email</span><input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required autoComplete="email" /></label>
          <label className="field"><span>Password</span><input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required autoComplete="current-password" /></label>
          <button className="btn btn-primary" disabled={sending}>{sending ? "Logging in…" : `Log in as ${role.toLowerCase()}`}</button>
        </form>
      </div>
    </div>
  );
};

export default Login;
