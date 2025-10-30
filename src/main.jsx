import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import App from "./App.jsx";
import SCPList from "./pages/SCPList.jsx";
import SCPDetails from "./pages/SCPDetails.jsx";
import AddSCP from "./pages/AddSCP.jsx";
import EditSCP from "./pages/EditSCP.jsx";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />}>
          <Route index element={<SCPList />} />
          <Route path="scp/:id" element={<SCPDetails />} />
          <Route path="add" element={<AddSCP />} />
          <Route path="edit/:id" element={<EditSCP />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);
