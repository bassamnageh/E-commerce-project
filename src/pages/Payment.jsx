import React from "react";
import { Container, Form, Button } from "react-bootstrap";

export default function Payment() {
  return (
    <Container className="mt-5" style={{ maxWidth: "600px" }}>
      <h3>Payment</h3>
      <Form>
        <Form.Group className="mb-3">
          <Form.Label>Card Number</Form.Label>
          <Form.Control type="text" placeholder="Enter card number" />
        </Form.Group>
        <Form.Group className="mb-3">
          <Form.Label>Expiration Date</Form.Label>
          <Form.Control type="text" placeholder="MM/YY" />
        </Form.Group>
        <Form.Group className="mb-3">
          <Form.Label>CVV</Form.Label>
          <Form.Control type="text" placeholder="CVV" />
        </Form.Group>
        <Button variant="success" type="submit">Pay Now</Button>
      </Form>
    </Container>
  );
}
