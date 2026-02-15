import React, { useState } from "react";
import Register from "./pages/Register";
import Login from "./pages/Login";
import AddInternship from "./pages/AddInternship";
import Internships from "./pages/Internships";

function App() {
  const [refreshSignal, setRefreshSignal] = useState(0);

  const handleAdd = () => setRefreshSignal(prev => prev + 1);

  return (
    <div style={{
      maxWidth: "700px",
      margin: "0 auto",
      padding: "20px",
      backgroundColor: "#000",
      color: "#fff",
      minHeight: "100vh"
    }}>
      <h1 style={{ color: "#d6b3ff", textAlign: "center" }}>Internship Portal</h1>

      <section style={{ marginBottom: "20px" }}>
        <Register />
      </section>

      <section style={{ marginBottom: "20px" }}>
        <Login />
      </section>

      <section style={{ marginBottom: "20px" }}>
        <AddInternship onAdd={handleAdd} />
      </section>

      <section>
        <Internships refreshSignal={refreshSignal} />
      </section>
    </div>
  );
}

export default App;
