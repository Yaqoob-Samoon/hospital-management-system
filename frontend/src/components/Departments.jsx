import React from "react";
import { Link } from "react-router-dom";
import { DEPARTMENTS } from "../api";
import { DEPARTMENT_ICONS } from "./departmentIcons";

const Departments = () => (
  <section className="section" aria-labelledby="dept-title">
    <div className="wrap">
      <div className="section-head">
        <h2 id="dept-title">Departments</h2>
        <p>Choose a department to see its doctors and their free times.</p>
      </div>
      <ul className="dept-list">
        {DEPARTMENTS.map((name) => {
          const Icon = DEPARTMENT_ICONS[name];
          return (
            <li key={name}>
              <Link to={`/appointment?department=${encodeURIComponent(name)}`}>
                <Icon aria-hidden="true" />
                {name}
                <span className="dept-go">See doctors</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  </section>
);

export default Departments;
