import React from "react";

const HelpCard = ({ help, onChatOpen, onVolunteer }) => {
  return (
    <div className="card mb-3">
      <div className="card-body">
        <h5 className="card-title">{help.title}</h5>
        <p className="card-text">{help.description}</p>
        <p className="card-text">
          <small className="text-muted">Location: {help.location}</small>
        </p>
        <p className="card-text">
          <small className="text-muted">Posted by: {help.user}</small>
        </p>
        <div className="d-flex gap-2">
          <button
            className="btn btn-sm btn-outline-primary"
            onClick={() => onChatOpen(help.id)}
          >
            Open Chat
          </button>
          <button
            className="btn btn-sm btn-success"
            onClick={() => onVolunteer(help.id)}
          >
            I Will Help
          </button>
        </div>
        {help.volunteer && (
          <p className="mt-2 text-success">
            ✅ {help.volunteer} is helping!
          </p>
        )}
      </div>
    </div>
  );
};

export default HelpCard;
