import React, { useState } from "react";
import { Container, Form, Button } from "react-bootstrap";

export default function ResetPassword() {
  const [email, setEmail] = useState("");

  const handleReset = (e) => {
    e.preventDefault();
    alert(`Password reset link sent to ${email}`);
  };

  return (
    <Container className="mt-5" style={{ maxWidth: "400px" }}>
      <h3>Reset Password</h3>
      <Form onSubmit={handleReset}>
        <Form.Group className="mb-3">
          <Form.Label>Email</Form.Label>
          <Form.Control 
            type="email" 
            value={email} 
            onChange={(e)=>setEmail(e.target.value)} 
            placeholder="Enter your email" 
            required
          />
        </Form.Group>
        <Button variant="primary" type="submit">Send Reset Link</Button>
      </Form>
    </Container>
  );
}
