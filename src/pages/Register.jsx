import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { Form, Button, Container, Alert } from "react-bootstrap";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("https://ecommerce.routemisr.com/api/v1/auth/register", { name, email, password });
      navigate("/login");
    } catch (err) {
      setError("خطأ في التسجيل");
    }
  };

  return (
    <Container className="py-5" style={{ maxWidth: "400px" }}>
      <h2>تسجيل حساب جديد</h2>
      {error && <Alert variant="danger">{error}</Alert>}
      <Form onSubmit={handleSubmit}>
        <Form.Group className="mb-3">
          <Form.Label>الاسم</Form.Label>
          <Form.Control type="text" value={name} onChange={(e) => setName(e.target.value)} required/>
        </Form.Group>
        <Form.Group className="mb-3">
          <Form.Label>البريد الإلكتروني</Form.Label>
          <Form.Control type="email" value={email} onChange={(e) => setEmail(e.target.value)} required/>
        </Form.Group>
        <Form.Group className="mb-3">
          <Form.Label>كلمة المرور</Form.Label>
          <Form.Control type="password" value={password} onChange={(e) => setPassword(e.target.value)} required/>
        </Form.Group>
        <Button type="submit">تسجيل</Button>
      </Form>
    </Container>
  );
}
