import React from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { getSCPById, deleteSCP } from "./data.js";

export default function SCPDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const scp = getSCPById(id);

  if (!scp) return <p>SCP not found.</p>;

  const handleDelete = () => {
    if (window.confirm("Delete this SCP?")) {
      deleteSCP(id);
      navigate("/");
    }
  };

  return (
    <div>
      <h2>{scp.item}</h2>
      <p><strong>Class:</strong> {scp.class}</p>
      <p><strong>Description:</strong> {scp.description}</p>
      <p><strong>Containment:</strong> {scp.containment}</p>

      <div style={{ marginTop: "15px" }}>
        <button
          onClick={() => navigate(`/edit/${scp.id}`)}
          style={{
            marginRight: "10px",
            background: "#fbbf24",
            border: "none",
            padding: "8px 12px",
            borderRadius: "6px",
            cursor: "pointer",
          }}
        >
          Edit
        </button>
        <button
          onClick={handleDelete}
          style={{
            background: "#dc2626",
            color: "#fff",
            border: "none",
            padding: "8px 12px",
            borderRadius: "6px",
            cursor: "pointer",
          }}
        >
          Delete
        </button>
        <Link to="/" style={{ marginLeft: "10px", color: "#2563eb" }}>
          ← Back to List
        </Link>
      </div>
    </div>
  );
}
