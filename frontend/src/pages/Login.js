import React, { useState } from "react";
import axios from "axios";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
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
      const res = await axios.post("/api/auth/login", { email, password });
      setMessage("Login successful");
      console.log(res.data);
    } catch (err) {
      setMessage(err.response?.data?.message || "Error");
    }
  };

  return (
    <div style={{ backgroundColor: "#1a1a1a", padding: "15px", borderRadius: "8px" }}>
      <h2 style={{ color: "#d6b3ff" }}>Login</h2>
      <form onSubmit={handleSubmit}>
        <input style={inputStyle} placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} required />
        <input style={inputStyle} placeholder="Password" type="password" value={password} onChange={e => setPassword(e.target.value)} required />
        <button style={buttonStyle} type="submit">Login</button>
      </form>
      {message && <p style={{ color: "#ff99cc", marginTop: "10px" }}>{message}</p>}
    </div>
  );
}

export default Login;
