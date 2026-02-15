import React, { useState } from "react";
import axios from "axios";

function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("student");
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

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("/api/auth/register", { name, email, password, role });
      setMessage(res.data.message);
      setName(""); setEmail(""); setPassword(""); setRole("student");
    } catch (err) {
      setMessage(err.response?.data?.message || "Error");
    }
  };

  return (
    <div style={{ backgroundColor: "#1a1a1a", padding: "15px", borderRadius: "8px" }}>
      <h2 style={{ color: "#d6b3ff" }}>Register</h2>
      <form onSubmit={handleSubmit}>
        <input style={inputStyle} placeholder="Name" value={name} onChange={e => setName(e.target.value)} required />
        <input style={inputStyle} placeholder="Email" type="email" value={email} onChange={e => setEmail(e.target.value)} required />
        <input style={inputStyle} placeholder="Password" type="password" value={password} onChange={e => setPassword(e.target.value)} required />
        <select style={inputStyle} value={role} onChange={e => setRole(e.target.value)}>
          <option value="student">Student</option>
          <option value="company">Company</option>
        </select>
        <button style={buttonStyle} type="submit">Register</button>
      </form>
      {message && <p style={{ color: "#ff99cc", marginTop: "10px" }}>{message}</p>}
    </div>
  );
}

export default Register;
