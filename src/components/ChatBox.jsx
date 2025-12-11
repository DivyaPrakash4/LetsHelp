import React, { useState, useEffect, useContext } from "react";
import { AuthContext } from "../context/AuthContext";

const ChatBox = ({ helpId }) => {
  const { user } = useContext(AuthContext);
  const [message, setMessage] = useState("");
  const [chat, setChat] = useState([]);

  // Load chat from localStorage
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem(`lfc_chat_${helpId}`)) || [];
    setChat(saved);
  }, [helpId]);

  const handleSend = (e) => {
    e.preventDefault();
    if (!message.trim()) return;
    const newMsg = { user: user.username, text: message, time: new Date().toLocaleTimeString() };
    const updated = [...chat, newMsg];
    setChat(updated);
    localStorage.setItem(`lfc_chat_${helpId}`, JSON.stringify(updated));
    setMessage("");
  };

  return (
    <div className="border rounded p-3 mt-3 bg-light">
      <h6>Public Chat</h6>
      <div className="chat-box" style={{ maxHeight: "200px", overflowY: "auto" }}>
        {chat.length ? (
          chat.map((msg, i) => (
            <p key={i} className="mb-1">
              <strong>{msg.user}: </strong> {msg.text}{" "}
              <small className="text-muted">({msg.time})</small>
            </p>
          ))
        ) : (
          <p className="text-muted">No messages yet.</p>
        )}
      </div>
      <form onSubmit={handleSend} className="d-flex mt-2">
        <input
          type="text"
          className="form-control me-2"
          placeholder="Type message..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
        <button className="btn btn-primary">Send</button>
      </form>
    </div>
  );
};

export default ChatBox;
