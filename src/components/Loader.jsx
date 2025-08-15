// src/components/Loader.jsx
import React from "react";
import { Spinner } from "react-bootstrap";

export default function Loader() {
  return (
    <div className="d-flex justify-content-center align-items-center" style={{ height: "50vh" }}>
      <Spinner animation="border" variant="primary" style={{ width: "3rem", height: "3rem" }} />
    </div>
  );
}
