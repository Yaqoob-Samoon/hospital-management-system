import React, { useContext, useState } from "react";
import { NavLink } from "react-router-dom";
import {
  HiOutlineCalendarDays,
  HiOutlineUserGroup,
  HiOutlineUserPlus,
  HiOutlineShieldCheck,
  HiOutlineChatBubbleLeftRight,
  HiOutlineArrowRightOnRectangle,
  HiBars3,
  HiXMark,
} from "react-icons/hi2";
import axios from "axios";
import { toast } from "react-toastify";
import { Context } from "../main";
import { API, errorText } from "../api";
import Logo from "./Logo";
import Avatar from "./Avatar";

const ADMIN_LINKS = [
  { to: "/", label: "Appointments", icon: HiOutlineCalendarDays, end: true },
  { to: "/doctors", label: "Doctors", icon: HiOutlineUserGroup },
  { to: "/doctor/addnew", label: "Add a doctor", icon: HiOutlineUserPlus },
  { to: "/admin/addnew", label: "Add an admin", icon: HiOutlineShieldCheck },
  { to: "/messages", label: "Messages", icon: HiOutlineChatBubbleLeftRight },
];
const DOCTOR_LINKS = [{ to: "/", label: "My schedule", icon: HiOutlineCalendarDays, end: true }];

const Sidebar = () => {
  const [open, setOpen] = useState(false);
  const { setIsAuthenticated, admin: user, setAdmin } = useContext(Context);
  const isDoctor = user?.role === "Doctor";

  const handleLogout = async () => {
    try {
      await axios.get(`${API}/user/${isDoctor ? "doctor" : "admin"}/logout`, { withCredentials: true });
      toast.success("You're logged out.");
      setIsAuthenticated(false);
      setAdmin({});
    } catch (error) {
      toast.error(errorText(error));
    }
  };

  return (
    <>
      <div className="topbar">
        <Logo light />
        <button aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <HiXMark /> : <HiBars3 />}
        </button>
      </div>
      <aside className={open ? "sidebar open" : "sidebar"}>
        <Logo light />
        <nav className="side-nav" aria-label="Main">
          {(isDoctor ? DOCTOR_LINKS : ADMIN_LINKS).map(({ to, label, icon: Icon, end }) => (
            <NavLink key={to} to={to} end={end} onClick={() => setOpen(false)}>
              <Icon aria-hidden="true" />
              {label}
            </NavLink>
          ))}
          <button onClick={handleLogout}>
            <HiOutlineArrowRightOnRectangle aria-hidden="true" />
            Log out
          </button>
        </nav>
        <div className="side-user">
          <Avatar person={user} size={40} />
          <p>
            {isDoctor ? "Dr. " : ""}
            {user?.firstName} {user?.lastName}
            <span>{isDoctor ? user?.doctorDepartment : "Admin"}</span>
          </p>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
