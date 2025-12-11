import React from "react";

const ItemCard = ({ item }) => {
  return (
    <div className="card mb-3" style={{ maxWidth: "500px", margin: "0 auto" }}>
      {item.image && (
        <img
          src={item.image}
          alt={item.name}
          className="card-img-top"
          style={{
            maxHeight: "200px",
            width: "auto",
            objectFit: "cover",
            margin: "0 auto",
            display: "block",
          }}
        />
      )}
      <div className="card-body">
        <h5 className="card-title">{item.name}</h5>
        <p className="card-text">{item.description}</p>
        <p className="card-text">
          <small className="text-muted">Location: {item.location}</small>
        </p>
        <p className="card-text">
          <small className="text-muted">Contact: {item.contact}</small>
        </p>
      </div>
    </div>
  );
};

export default ItemCard;
