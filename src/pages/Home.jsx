import React from "react";
import { Container, Row, Col, Button } from "react-bootstrap";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <Container className="mt-5 text-center">
      <h1>Welcome to E-Commerce</h1>
      <p>Discover the best products!</p>
      <Row className="justify-content-center mt-4">
        <Col xs={12} md={4}>
          <Button as={Link} to="/products" variant="primary" className="w-100">Shop Now</Button>
        </Col>
      </Row>
    </Container>
  );
}
