// src/components/Spinner.jsx
import React from "react";
import { Spinner as BootstrapSpinner } from "react-bootstrap";

export default function Spinner() {
  return (
    <div className="d-flex justify-content-center align-items-center" style={{ minHeight: "300px" }}>
      <BootstrapSpinner animation="border" variant="primary" />
    </div>
  );
}
