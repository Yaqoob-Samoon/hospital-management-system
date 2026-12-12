import React, { useContext, useEffect, useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import axios from "axios";
import "./App.css";
import { Context } from "./main";
import { API } from "./api";
import Dashboard from "./components/Dashboard";
import DoctorPortal from "./components/DoctorPortal";
import Login from "./components/Login";
import AddNewDoctor from "./components/AddNewDoctor";
import AddNewAdmin from "./components/AddNewAdmin";
import Messages from "./components/Messages";
import Doctors from "./components/Doctors";
import Sidebar from "./components/Sidebar";

const App = () => {
  const { isAuthenticated, setIsAuthenticated, admin, setAdmin } = useContext(Context);
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    const fetchUser = async () => {
      // Admins and doctors share this app, so check both sessions
      for (const role of ["admin", "doctor"]) {
        try {
          const { data } = await axios.get(`${API}/user/${role}/me`, { withCredentials: true });
          setAdmin(data.user);
          setIsAuthenticated(true);
          setChecking(false);
          return;
        } catch {
          // not logged in with this role
        }
      }
      setIsAuthenticated(false);
      setAdmin({});
      setChecking(false);
    };
    fetchUser();
  }, [isAuthenticated]);

  if (checking) return null;

  const routes = (
    <Routes>
      <Route path="/" element={admin?.role === "Doctor" ? <DoctorPortal /> : <Dashboard />} />
      <Route path="/login" element={<Login />} />
      <Route path="/doctor/addnew" element={<AddNewDoctor />} />
      <Route path="/admin/addnew" element={<AddNewAdmin />} />
      <Route path="/messages" element={<Messages />} />
      <Route path="/doctors" element={<Doctors />} />
    </Routes>
  );

  return (
    <Router>
      {isAuthenticated ? (
        <div className="shell">
          <Sidebar />
          <main>{routes}</main>
        </div>
      ) : (
        routes
      )}
      <ToastContainer position="top-center" autoClose={3500} />
    </Router>
  );
};

export default App;
