import React, { useContext, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Dashboard from "./components/Dashboard";
import DoctorPortal from "./components/DoctorPortal";
import Login from "./components/Login";
import AddNewDoctor from "./components/AddNewDoctor";
import Messages from "./components/Messages";
import Doctors from "./components/Doctors";
import { Context } from "./main";
import axios from "axios";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Sidebar from "./components/Sidebar";
import AddNewAdmin from "./components/AddNewAdmin";
import "./App.css";

const App = () => {
  const { isAuthenticated, setIsAuthenticated, admin, setAdmin } =
    useContext(Context);

  useEffect(() => {
    const fetchUser = async () => {
      // The dashboard is shared by admins and doctors, so check both sessions
      for (const role of ["admin", "doctor"]) {
        try {
          const response = await axios.get(
            `http://localhost:4000/api/v1/user/${role}/me`,
            { withCredentials: true }
          );
          setAdmin(response.data.user);
          setIsAuthenticated(true);
          return;
        } catch (error) {
          // not logged in with this role
        }
      }
      setIsAuthenticated(false);
      setAdmin({});
    };
    fetchUser();
  }, [isAuthenticated]);

  return (
    <Router>
      <Sidebar />
      <Routes>
        <Route
          path="/"
          element={admin?.role === "Doctor" ? <DoctorPortal /> : <Dashboard />}
        />
        <Route path="/login" element={<Login />} />
        <Route path="/doctor/addnew" element={<AddNewDoctor />} />
        <Route path="/admin/addnew" element={<AddNewAdmin />} />
        <Route path="/messages" element={<Messages />} />
        <Route path="/doctors" element={<Doctors />} />
      </Routes>
      <ToastContainer position="top-center" />
    </Router>
  );
};

export default App;
