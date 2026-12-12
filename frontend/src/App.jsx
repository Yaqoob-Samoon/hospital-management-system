import React, { useContext, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import axios from "axios";
import "./App.css";
import { Context } from "./main";
import { API } from "./api";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./Pages/Home";
import Appointment from "./Pages/Appointment";
import AboutUs from "./Pages/AboutUs";
import Register from "./Pages/Register";
import Login from "./Pages/Login";
import Doctors from "./Pages/Doctors";

const App = () => {
  const { isAuthenticated, setIsAuthenticated, setUser } = useContext(Context);

  // Check the login cookie on load and after logging in or out
  useEffect(() => {
    axios
      .get(`${API}/user/patient/me`, { withCredentials: true })
      .then(({ data }) => {
        setUser(data.user);
        setIsAuthenticated(true);
      })
      .catch(() => {
        setUser({});
        setIsAuthenticated(false);
      });
  }, [isAuthenticated]);

  return (
    <Router>
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/appointment" element={<Appointment />} />
          <Route path="/doctors" element={<Doctors />} />
          <Route path="/about" element={<AboutUs />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
        </Routes>
      </main>
      <Footer />
      <ToastContainer position="top-center" autoClose={3500} />
    </Router>
  );
};

export default App;
