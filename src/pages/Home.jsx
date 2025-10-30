import React from "react";
import { useNavigate } from "react-router-dom";
import scpData from "../data/scpData.js";
import "./Home.css";

export default function Home() {
  const navigate = useNavigate();

  const handleClick = (id) => {
    navigate(`/scp/${id}`);
  };

  return (
    <div className="home-container">
      <div className="home-content">
        <h1 className="home-title">SCP Management System</h1>
        <p className="home-subtitle">Select an SCP below to view its details.</p>

        <div className="scp-list">
          {scpData.map((scp) => (
            <div
              key={scp.id}
              className="scp-card"
              onClick={() => handleClick(scp.id)}
            >
              {scp.image && (
                <img src={scp.image} alt={scp.item} className="scp-thumbnail" />
              )}
              <h3>{scp.item}</h3>
              <p className="scp-class">Class: {scp.class}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
