import React, { useContext, useEffect, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import { Context } from "../main";
import { API, DEPARTMENTS, clinicToday, errorText } from "../api";

const EMPTY_PATIENT = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  nic: "",
  dob: "",
  gender: "",
  address: "",
};

const AppointmentForm = () => {
  const { isAuthenticated, user } = useContext(Context);
  const [params] = useSearchParams();

  const [department, setDepartment] = useState(params.get("department") || DEPARTMENTS[0]);
  const [doctors, setDoctors] = useState([]);
  const [doctorId, setDoctorId] = useState("");
  const [date, setDate] = useState(params.get("date") || "");
  const [slots, setSlots] = useState(null); // null = nothing to show yet
  const [time, setTime] = useState("");
  const [slotsVersion, setSlotsVersion] = useState(0);
  const [patient, setPatient] = useState(EMPTY_PATIENT);
  const [hasVisited, setHasVisited] = useState(false);
  const [sending, setSending] = useState(false);

  // A time picked on the home page, applied once its slots have loaded
  const wantedTime = useRef(params.get("time"));

  // Fill in the logged-in patient's own details
  useEffect(() => {
    if (!user?.email) return;
    setPatient((current) => ({
      ...current,
      firstName: user.firstName || "",
      lastName: user.lastName || "",
      email: user.email || "",
      phone: user.phone || "",
      nic: user.nic || "",
      dob: user.dob ? String(user.dob).slice(0, 10) : "",
      gender: user.gender || "",
    }));
  }, [user]);

  useEffect(() => {
    axios
      .get(`${API}/user/doctors`)
      .then(({ data }) => {
        setDoctors(data.doctors);
        const wanted = data.doctors.find((d) => d._id === params.get("doctor"));
        if (wanted) {
          setDepartment(wanted.doctorDepartment);
          setDoctorId(wanted._id);
        }
      })
      .catch(() => toast.error("Doctors couldn't be loaded. Refresh the page to try again."));
  }, []);

  // Load free slots whenever the doctor or the date changes
  useEffect(() => {
    setTime("");
    if (!doctorId || !date) {
      setSlots(null);
      return;
    }
    let ignore = false;
    setSlots(undefined); // loading
    axios
      .get(`${API}/appointment/slots`, { params: { doctorId, date } })
      .then(({ data }) => {
        if (ignore) return;
        setSlots(data.slots);
        if (wantedTime.current && data.slots.includes(wantedTime.current)) {
          setTime(wantedTime.current);
        }
        wantedTime.current = null;
      })
      .catch(() => !ignore && setSlots([]));
    return () => {
      ignore = true;
    };
  }, [doctorId, date, slotsVersion]);

  const doctor = doctors.find((d) => d._id === doctorId);
  const departmentDoctors = doctors.filter((d) => d.doctorDepartment === department);
  const set = (key) => (e) => setPatient({ ...patient, [key]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!time) {
      toast.error("Choose a time slot first.");
      return;
    }
    setSending(true);
    try {
      await axios.post(
        `${API}/appointment/post`,
        { ...patient, appointment_date: date, appointment_time: time, doctorId, hasVisited },
        { withCredentials: true }
      );
      toast.success("Appointment requested. You'll see it confirmed once the front desk accepts it.");
      setTime("");
      setPatient((current) => ({ ...current, address: "" }));
      setHasVisited(false);
    } catch (error) {
      toast.error(errorText(error));
    } finally {
      setSending(false);
      setSlotsVersion((v) => v + 1); // refresh, the slot may be gone
    }
  };

  const dateLabel = date
    ? new Date(`${date}T12:00:00`).toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" })
    : "Not chosen";

  return (
    <div className="wrap booking">
      <form onSubmit={handleSubmit} id="booking-form">
        {!isAuthenticated && (
          <p className="notice">
            You need an account to book. <Link to="/login">Log in</Link> or <Link to="/register">create one</Link>, it takes a minute.
          </p>
        )}

        <fieldset>
          <legend>Doctor and time</legend>
          <div className="grid-2">
            <label className="field">
              <span>Department</span>
              <select
                value={department}
                onChange={(e) => {
                  setDepartment(e.target.value);
                  setDoctorId("");
                }}
              >
                {DEPARTMENTS.map((name) => <option key={name}>{name}</option>)}
              </select>
            </label>
            <label className="field">
              <span>Doctor</span>
              <select value={doctorId} onChange={(e) => setDoctorId(e.target.value)} required>
                <option value="">
                  {departmentDoctors.length ? "Choose a doctor" : "No doctors in this department yet"}
                </option>
                {departmentDoctors.map((d) => (
                  <option value={d._id} key={d._id}>Dr. {d.firstName} {d.lastName}</option>
                ))}
              </select>
            </label>
            <label className="field">
              <span>Date</span>
              <input type="date" min={clinicToday()} value={date} onChange={(e) => setDate(e.target.value)} required />
            </label>
          </div>

          <div className="field" role="group" aria-labelledby="slots-label">
            <span id="slots-label">Free times</span>
            {slots === null && <p className="slots-note">Choose a doctor and a date to see free times.</p>}
            {slots === undefined && <p className="slots-note">Checking free times…</p>}
            {Array.isArray(slots) && slots.length === 0 && (
              <p className="slots-note">No free times on this day. Try another date.</p>
            )}
            {Array.isArray(slots) && slots.length > 0 && (
              <div className="slots">
                {slots.map((slot) => (
                  <button
                    type="button"
                    key={slot}
                    aria-pressed={slot === time}
                    className={slot === time ? "slot selected" : "slot"}
                    onClick={() => setTime(slot)}
                  >
                    {slot}
                  </button>
                ))}
              </div>
            )}
          </div>
        </fieldset>

        <fieldset>
          <legend>Patient details</legend>
          <div className="grid-2">
            <label className="field"><span>First name</span><input value={patient.firstName} onChange={set("firstName")} required autoComplete="given-name" /></label>
            <label className="field"><span>Last name</span><input value={patient.lastName} onChange={set("lastName")} required autoComplete="family-name" /></label>
            <label className="field"><span>Email</span><input type="email" value={patient.email} onChange={set("email")} required autoComplete="email" /></label>
            <label className="field"><span>Mobile number</span><input type="tel" inputMode="numeric" pattern="[0-9]{11}" value={patient.phone} onChange={set("phone")} required autoComplete="tel" /><small>11 digits</small></label>
            <label className="field"><span>CNIC</span><input inputMode="numeric" pattern="[0-9]{13}" value={patient.nic} onChange={set("nic")} required /><small>13 digits, no dashes</small></label>
            <label className="field"><span>Date of birth</span><input type="date" value={patient.dob} onChange={set("dob")} required /></label>
            <label className="field">
              <span>Gender</span>
              <select value={patient.gender} onChange={set("gender")} required>
                <option value="">Choose</option>
                <option>Male</option>
                <option>Female</option>
              </select>
            </label>
          </div>
          <label className="field"><span>Address</span><textarea rows={3} value={patient.address} onChange={set("address")} required autoComplete="street-address" /></label>
          <label className="check">
            <input type="checkbox" checked={hasVisited} onChange={(e) => setHasVisited(e.target.checked)} />
            I've been to ShifaCare before
          </label>
        </fieldset>
      </form>

      <aside className="summary" aria-label="Your appointment">
        <h2>Your appointment</h2>
        <dl>
          <div><dt>Doctor</dt><dd>{doctor ? `Dr. ${doctor.firstName} ${doctor.lastName}` : "Not chosen"}</dd></div>
          <div><dt>Department</dt><dd>{department}</dd></div>
          <div><dt>Date</dt><dd>{dateLabel}</dd></div>
          <div><dt>Time</dt><dd>{time || "Not chosen"}</dd></div>
        </dl>
        <button className="btn btn-primary" type="submit" form="booking-form" disabled={sending || !isAuthenticated}>
          {sending ? "Booking…" : "Request appointment"}
        </button>
        <p>The front desk confirms each request. The time is held for you until then.</p>
      </aside>
    </div>
  );
};

export default AppointmentForm;
