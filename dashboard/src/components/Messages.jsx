import React, { useContext, useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import { Context } from "../main";
import { API, errorText } from "../api";

const Messages = () => {
  const [messages, setMessages] = useState([]);
  const { isAuthenticated } = useContext(Context);

  useEffect(() => {
    axios
      .get(`${API}/message/getall`, { withCredentials: true })
      .then(({ data }) => setMessages(data.messages))
      .catch((error) => toast.error(errorText(error)));
  }, []);

  if (!isAuthenticated) return <Navigate to="/login" />;

  return (
    <section className="page">
      <div className="page-title">
        <div>
          <h1>Messages</h1>
          <p>Questions sent from the patient website. Reply by email.</p>
        </div>
      </div>
      <div className="panel">
        {messages.length > 0 ? (
          <ul className="messages">
            {[...messages].reverse().map((m) => (
              <li key={m._id}>
                <header>
                  <strong>{m.firstName} {m.lastName}</strong>
                  <a href={`mailto:${m.email}`}>{m.email}</a>
                  <span>{m.phone}</span>
                </header>
                <p>{m.message}</p>
              </li>
            ))}
          </ul>
        ) : (
          <p className="empty">No messages yet.</p>
        )}
      </div>
    </section>
  );
};

export default Messages;
