import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { getSCPData, deleteSCP } from "./data.js";

export default function SCPList() {
  const [scps, setScps] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    setScps(getSCPData());
  }, []);

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this SCP?")) {
      deleteSCP(id);
      setScps(getSCPData());
    }
  };

  return (
    <div>
      <h2>SCP Catalogue</h2>
      <ul>
        {scps.map((scp) => (
          <li key={scp.id} style={{ marginBottom: "10px" }}>
            <Link to={`/scp/${scp.id}`} style={{ color: "#2563eb" }}>
              {scp.item} - {scp.class}
            </Link>{" "}
            <button
              onClick={() => navigate(`/edit/${scp.id}`)}
              style={{
                marginLeft: "10px",
                background: "#fbbf24",
                border: "none",
                padding: "5px 10px",
                cursor: "pointer",
                borderRadius: "4px",
              }}
            >
              Edit
            </button>
            <button
              onClick={() => handleDelete(scp.id)}
              style={{
                marginLeft: "10px",
                background: "#dc2626",
                color: "#fff",
                border: "none",
                padding: "5px 10px",
                cursor: "pointer",
                borderRadius: "4px",
              }}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>

      <button
        onClick={() => {
          localStorage.removeItem("scp_data");
          window.location.reload();
        }}
        style={{
          background: "#6b7280",
          color: "#fff",
          border: "none",
          borderRadius: "6px",
          padding: "8px 12px",
          marginTop: "20px",
          cursor: "pointer",
        }}
      >
        Clear All Data
      </button>
    </div>
  );
}
