import React from "react";
import { Outlet } from "react-router-dom";
import NavMenu from "./pages/NavMenu.jsx";

export default function App() {
  return (
    <div className="app-container">
      <header className="app-header">
        <div className="header-content">
          <h1>SCP Management System</h1>
          <NavMenu />
        </div>
      </header>

      <main className="app-main">
        <Outlet />
      </main>

      <footer className="app-footer">
        <small>© {new Date().getFullYear()} SCP Project | All rights reserved.</small>
      </footer>

      {/* Styles */}
      <style jsx="true">{`
        /* Container */
        .app-container {
          font-family: 'Arial', sans-serif;
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          background-color: #0f1115; /* dark background */
          color: #f9fafb; /* light text */
        }

        /* Header */
        .app-header {
          background-color: #111827;
          box-shadow: 0 2px 6px rgba(0,0,0,0.4);
        }

        .header-content {
          width: 90%;
          max-width: 1200px;
          margin: 0 auto;
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 15px 0;
        }

        .header-content h1 {
          font-size: 1.8rem;
          font-weight: bold;
          color: #f9fafb;
        }

        /* Main */
        .app-main {
          flex: 1;
          width: 90%;
          max-width: 1200px;
          margin: 20px auto;
          padding: 20px;
          background-color: #1e1e1e; /* SCP dark card style */
          border-radius: 12px;
          box-shadow: 0 4px 20px rgba(0,0,0,0.5);
        }

        /* Footer */
        .app-footer {
          background-color: #111827;
          color: #f9fafb;
          text-align: center;
          padding: 15px 0;
          font-size: 0.9rem;
        }

        /* Responsive */
        @media (max-width: 768px) {
          .header-content {
            flex-direction: column;
            gap: 10px;
          }

          .app-main {
            width: 95%;
            padding: 15px;
          }
        }
      `}</style>
    </div>
  );
}
