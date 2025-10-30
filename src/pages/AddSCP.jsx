import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { addSCP } from "./data.js";

export default function AddSCP() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    id: "",
    item: "",
    class: "",
    description: "",
    containment: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.id || !form.item) {
      alert("Please enter at least an ID and item name.");
      return;
    }

    addSCP(form);
    navigate("/"); // go back to SCP list
  };

  return (
    <div>
      <h2>Add New SCP</h2>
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
          name="id"
          placeholder="SCP ID (e.g., 999)"
          value={form.id}
          onChange={handleChange}
          required
        />
        <input
          name="item"
          placeholder="Item Name (e.g., SCP-999)"
          value={form.item}
          onChange={handleChange}
          required
        />
        <input
          name="class"
          placeholder="Class (e.g., Safe, Euclid, Keter)"
          value={form.class}
          onChange={handleChange}
        />
        <textarea
          name="description"
          placeholder="Description"
          value={form.description}
          onChange={handleChange}
          rows="3"
        />
        <textarea
          name="containment"
          placeholder="Containment Procedures"
          value={form.containment}
          onChange={handleChange}
          rows="3"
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
          Add SCP
        </button>
      </form>
    </div>
  );
}
