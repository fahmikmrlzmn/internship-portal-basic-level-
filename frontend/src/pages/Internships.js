import React, { useEffect, useState } from "react";
import axios from "axios";

function Internships({ refreshSignal }) {
  const [internships, setInternships] = useState([]);
  const [message, setMessage] = useState("");
  const API_BASE = "/api/internships";

  const fetchInternships = async () => {
    try {
      const res = await axios.get(API_BASE);
      setInternships(res.data);
      setMessage("");
    } catch (err) {
      console.error(err);
      setMessage("Failed to fetch internships.");
    }
  };

  useEffect(() => { fetchInternships(); }, [refreshSignal]);

  const handleDelete = async (id) => {
    try {
      await axios.delete(`${API_BASE}/${id}`);
      setMessage("Internship deleted");
      fetchInternships();
    } catch (err) { setMessage("Delete failed"); }
  };

  const handleApply = async (id) => {
    try {
      const res = await axios.post(`${API_BASE}/apply/${id}`);
      setMessage(res.data.message);
    } catch (err) { setMessage("Apply failed"); }
  };

  const cardStyle = {
    border: "1px solid #d6b3ff",
    borderRadius: "5px",
    margin: "10px 0",
    padding: "10px",
    backgroundColor: "#1a1a1a",
    color: "#fff"
  };

  const buttonStyle = {
    padding: "5px 10px",
    marginRight: "10px",
    border: "none",
    borderRadius: "3px",
    cursor: "pointer"
  };

  const applyBtn = { ...buttonStyle, backgroundColor: "#8000ff", color: "#fff" };
  const deleteBtn = { ...buttonStyle, backgroundColor: "#ff1a75", color: "#fff" };

  return (
    <div>
      <h2 style={{ color: "#d6b3ff" }}>Available Internships</h2>
      {message && <p style={{ color: "#ff99cc" }}>{message}</p>}
      {internships.length === 0 && !message ? (
        <p style={{ color: "#aaa" }}>No internships found.</p>
      ) : (
        internships.map((i) => (
          <div key={i._id} style={cardStyle}>
            <h3 style={{ color: "#d6b3ff" }}>{i.title}</h3>
            <p><b>Company:</b> {i.company}</p>
            <p><b>Location:</b> {i.location}</p>
            <p><b>Description:</b> {i.description}</p>
            <button style={applyBtn} onClick={() => handleApply(i._id)}>Apply</button>
            <button style={deleteBtn} onClick={() => handleDelete(i._id)}>Delete</button>
          </div>
        ))
      )}
    </div>
  );
}

export default Internships;
