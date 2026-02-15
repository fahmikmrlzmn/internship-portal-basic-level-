import React, { useState } from "react";
import axios from "axios";

function AddInternship({ onAdd }) {
  const [title, setTitle] = useState("");
  const [company, setCompany] = useState("");
  const [location, setLocation] = useState("");
  const [description, setDescription] = useState("");
  const [message, setMessage] = useState("");

  const inputStyle = {
    width: "100%",
    padding: "8px",
    margin: "5px 0",
    borderRadius: "4px",
    border: "1px solid #d6b3ff",
    backgroundColor: "#333",
    color: "#fff"
  };

  const buttonStyle = {
    backgroundColor: "#8000ff",
    color: "#fff",
    border: "none",
    borderRadius: "4px",
    padding: "8px 12px",
    cursor: "pointer",
    marginTop: "5px"
  };

  const formStyle = {
    backgroundColor: "#1a1a1a",
    padding: "15px",
    borderRadius: "8px",
    marginBottom: "20px"
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title || !company || !location || !description) {
      setMessage("All fields are required!");
      return;
    }
    try {
      const res = await axios.post("/api/internships", { title, company, location, description });
      setMessage(res.data.message);
      setTitle(""); setCompany(""); setLocation(""); setDescription("");
      if (onAdd) onAdd();
    } catch (err) {
      setMessage(err.response?.data?.message || "Error creating internship");
    }
  };

  return (
    <div style={formStyle}>
      <h2 style={{ color: "#d6b3ff" }}>Add Internship</h2>
      <form onSubmit={handleSubmit}>
        <input style={inputStyle} placeholder="Title" value={title} onChange={e => setTitle(e.target.value)} required />
        <input style={inputStyle} placeholder="Company" value={company} onChange={e => setCompany(e.target.value)} required />
        <input style={inputStyle} placeholder="Location" value={location} onChange={e => setLocation(e.target.value)} required />
        <textarea style={{ ...inputStyle, height: "80px" }} placeholder="Description" value={description} onChange={e => setDescription(e.target.value)} required />
        <button style={buttonStyle} type="submit">Add Internship</button>
      </form>
      {message && <p style={{ color: "#ff99cc", marginTop: "10px" }}>{message}</p>}
    </div>
  );
}

export default AddInternship;
