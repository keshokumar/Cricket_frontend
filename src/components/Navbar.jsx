import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav style={{ padding: "10px", background: "#0077cc", color: "white" }}>
      <h2 style={{ display: "inline", marginRight: "20px" }}>🏏 Cricket App</h2>
      <Link to="/" style={{ marginRight: "15px", color: "white" }}>Home</Link>
      <Link to="/add" style={{ color: "white" }}>Add Player</Link>
    </nav>
  );
}

export default Navbar;
