import React, { useState, useContext, useEffect } from "react";
import { AuthContext } from "../context/AuthContext";
import HelpCard from "../components/HelpCard";
import ChatBox from "../components/ChatBox";

const Community = () => {
  const { user } = useContext(AuthContext);
  const [helpPosts, setHelpPosts] = useState([]);
  const [form, setForm] = useState({ title: "", description: "", location: "" });
  const [activeChat, setActiveChat] = useState(null);

  // Load from localStorage
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("lfc_help")) || [];
    setHelpPosts(saved);
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newPost = {
      id: Date.now(),
      ...form,
      user: user.username,
      volunteer: null,
    };
    const updated = [newPost, ...helpPosts];
    setHelpPosts(updated);
    localStorage.setItem("lfc_help", JSON.stringify(updated));
    setForm({ title: "", description: "", location: "" });
  };

  const handleVolunteer = (id) => {
    const updated = helpPosts.map((h) =>
      h.id === id ? { ...h, volunteer: user.username } : h
    );
    setHelpPosts(updated);
    localStorage.setItem("lfc_help", JSON.stringify(updated));
  };

  return (
    <div className="container mt-5">
      <h2>Community Help</h2>

      {/* Post Help Request */}
      <form onSubmit={handleSubmit} className="mb-4">
        <input
          name="title"
          className="form-control mb-2"
          placeholder="Help Title"
          value={form.title}
          onChange={handleChange}
          required
        />
        <textarea
          name="description"
          className="form-control mb-2"
          placeholder="Describe your need"
          value={form.description}
          onChange={handleChange}
          required
        />
        <input
          name="location"
          className="form-control mb-2"
          placeholder="Location"
          value={form.location}
          onChange={handleChange}
          required
        />
        <button className="btn btn-success w-100">Post Help Request</button>
      </form>

      {/* Help Posts List */}
      {helpPosts.length ? (
        helpPosts.map((h) => (
          <div key={h.id}>
            <HelpCard
              help={h}
              onChatOpen={setActiveChat}
              onVolunteer={handleVolunteer}
            />
            {activeChat === h.id && <ChatBox helpId={h.id} />}
          </div>
        ))
      ) : (
        <p className="text-muted">No help requests yet.</p>
      )}
    </div>
  );
};

export default Community;
