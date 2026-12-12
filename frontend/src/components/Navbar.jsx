import React, { useContext, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { HiBars3, HiXMark } from "react-icons/hi2";
import axios from "axios";
import { toast } from "react-toastify";
import { Context } from "../main";
import { API, errorText } from "../api";
import Logo from "./Logo";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const { isAuthenticated, setIsAuthenticated } = useContext(Context);
  const navigate = useNavigate();
  const close = () => setOpen(false);

  const handleLogout = async () => {
    try {
      await axios.get(`${API}/user/patient/logout`, { withCredentials: true });
      toast.success("You're logged out.");
      setIsAuthenticated(false);
      close();
      navigate("/");
    } catch (error) {
      toast.error(errorText(error));
    }
  };

  return (
    <header className="site-header">
      <div className="wrap">
        <Link to="/" onClick={close} aria-label="ShifaCare home">
          <Logo />
        </Link>
        <button
          className="menu-btn"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen(!open)}
        >
          {open ? <HiXMark /> : <HiBars3 />}
        </button>
        <nav id="site-nav" className={open ? "nav open" : "nav"}>
          <div className="nav-links">
            <NavLink to="/" end onClick={close}>Home</NavLink>
            <NavLink to="/doctors" onClick={close}>Doctors</NavLink>
            <NavLink to="/appointment" onClick={close}>Book an appointment</NavLink>
            <NavLink to="/about" onClick={close}>About</NavLink>
          </div>
          {isAuthenticated ? (
            <button className="btn btn-quiet" onClick={handleLogout}>Log out</button>
          ) : (
            <Link className="btn btn-primary" to="/login" onClick={close}>Log in</Link>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
