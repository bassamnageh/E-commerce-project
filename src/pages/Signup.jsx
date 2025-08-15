import React, { useState } from "react";
import { Container, Form, Button } from "react-bootstrap";
import { useNavigate, Link } from "react-router-dom";

export default function Signup() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSignup = (e) => {
    e.preventDefault();
    // مثال تسجيل مؤقت
    alert("Account created successfully");
    navigate("/login");
  };

  return (
    <Container className="mt-5" style={{ maxWidth: "400px" }}>
      <h3>Signup</h3>
      <Form onSubmit={handleSignup}>
        <Form.Group className="mb-3">
          <Form.Label>Email</Form.Label>
          <Form.Control 
            type="email" 
            value={email} 
            onChange={(e)=>setEmail(e.target.value)} 
            placeholder="Enter email" 
            required
          />
        </Form.Group>
        <Form.Group className="mb-3">
          <Form.Label>Password</Form.Label>
          <Form.Control 
            type="password" 
            value={password} 
            onChange={(e)=>setPassword(e.target.value)} 
            placeholder="Password" 
            required
          />
        </Form.Group>
        <Button variant="success" type="submit">Signup</Button>
      </Form>
      <div className="mt-2">
        <Link to="/login">Already have an account? Login</Link>
      </div>
    </Container>
  );
}
