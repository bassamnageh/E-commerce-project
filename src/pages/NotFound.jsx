import React from "react";
import { Container } from "react-bootstrap";
import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <Container className="mt-5 text-center">
      <h1>404</h1>
      <h3>Page Not Found</h3>
      <Link to="/">Go Home</Link>
    </Container>
  );
}
