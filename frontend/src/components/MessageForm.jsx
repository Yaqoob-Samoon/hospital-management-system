import React, { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { API, errorText } from "../api";
import Hours from "./Hours";
import Photo from "./Photo";

const EMPTY = { firstName: "", lastName: "", email: "", phone: "", message: "" };

const MessageForm = () => {
  const [form, setForm] = useState(EMPTY);
  const [sending, setSending] = useState(false);
  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    try {
      await axios.post(`${API}/message/send`, form, { withCredentials: true });
      toast.success("Message sent. The front desk will reply by email.");
      setForm(EMPTY);
    } catch (error) {
      toast.error(errorText(error));
    } finally {
      setSending(false);
    }
  };

  return (
    <section className="section" aria-labelledby="contact-title">
      <div className="wrap contact">
        <div>
          <div className="section-head">
            <h2 id="contact-title">Questions before you book?</h2>
            <p>Send the front desk a message and they'll reply by email.</p>
          </div>
          <Hours />
          <Photo name="reception.jpg" alt="The ShifaCare front desk" className="contact-photo" hideIfMissing />
        </div>
        <form className="stack" onSubmit={handleSubmit}>
          <div className="grid-2">
            <label className="field"><span>First name</span><input value={form.firstName} onChange={set("firstName")} minLength={3} required autoComplete="given-name" /></label>
            <label className="field"><span>Last name</span><input value={form.lastName} onChange={set("lastName")} minLength={3} required autoComplete="family-name" /></label>
            <label className="field"><span>Email</span><input type="email" value={form.email} onChange={set("email")} required autoComplete="email" /></label>
            <label className="field"><span>Mobile number</span><input type="tel" inputMode="numeric" pattern="[0-9]{11}" placeholder="03001234567" value={form.phone} onChange={set("phone")} required autoComplete="tel" /><small>11 digits</small></label>
          </div>
          <label className="field"><span>Message</span><textarea rows={5} value={form.message} onChange={set("message")} minLength={10} required /></label>
          <div><button className="btn btn-primary" disabled={sending}>{sending ? "Sending…" : "Send message"}</button></div>
        </form>
      </div>
    </section>
  );
};

export default MessageForm;
