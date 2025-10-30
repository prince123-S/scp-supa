import React from "react";
import { Link } from "react-router-dom";

export default function NavMenu() {
  return (
    <nav>
      <Link to="/" style={{ color: "#fff", textDecoration: "none", marginRight: "20px" }}>
        Home
      </Link>
      <Link to="/add" style={{ color: "#fff", textDecoration: "none" }}>
        + Add SCP
      </Link>
    </nav>
  );
}
