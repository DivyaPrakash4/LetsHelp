import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import ImageUploader from "../components/ImageUploader";
import { saveItem } from "../utils/storage";

const ReportLost = () => {
  const [form, setForm] = useState({ name: "", description: "", location: "", contact: "", image: "" });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    saveItem("lost", form);
    navigate("/search-items"); // go to search after submit
  };

  return (
    <div className="container mt-5" style={{ maxWidth: "600px" }}>
      <h3>Report Lost Item</h3>
      <form onSubmit={handleSubmit}>
        <input name="name" className="form-control mb-2" placeholder="Item Name" onChange={handleChange} required />
        <textarea name="description" className="form-control mb-2" placeholder="Description" onChange={handleChange}></textarea>
        <input name="location" className="form-control mb-2" placeholder="Location" onChange={handleChange} required />
        <input name="contact" className="form-control mb-2" placeholder="Contact Number" onChange={handleChange} required />
        <ImageUploader onChange={(img) => setForm({ ...form, image: img })} />
        <button className="btn btn-danger mt-3 w-100">Submit</button>
      </form>
    </div>
  );
};

export default ReportLost;
