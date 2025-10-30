import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getSCPById, updateSCP } from "./data.js";

export default function EditSCP() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState(null);

  useEffect(() => {
    const scp = getSCPById(id);
    if (scp) setForm(scp);
  }, [id]);

  if (!form) return <p>Loading SCP...</p>;

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    updateSCP(id, form);
    navigate(`/scp/${id}`);
  };

  return (
    <div>
      <h2>Edit SCP</h2>
      <form
        onSubmit={handleSubmit}
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "10px",
          maxWidth: "500px",
        }}
      >
        <input
          name="item"
          value={form.item}
          onChange={handleChange}
          placeholder="SCP Item"
          required
        />
        <input
          name="class"
          value={form.class}
          onChange={handleChange}
          placeholder="Class"
        />
        <textarea
          name="description"
          value={form.description}
          onChange={handleChange}
          rows="3"
          placeholder="Description"
        />
        <textarea
          name="containment"
          value={form.containment}
          onChange={handleChange}
          rows="3"
          placeholder="Containment Procedures"
        />
        <button
          type="submit"
          style={{
            padding: "10px",
            backgroundColor: "#2563eb",
            color: "#fff",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
          }}
        >
          Save Changes
        </button>
      </form>
    </div>
  );
}
