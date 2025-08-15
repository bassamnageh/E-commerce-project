import React, { useEffect, useState } from "react";
import axios from "axios";
import { Container, Row, Col, Spinner, Card, Button } from "react-bootstrap";
import { Link } from "react-router-dom";

export default function Categories() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        setLoading(true);
        const res = await axios.get("https://ecommerce.routemisr.com/api/v1/categories");
        setCategories(res.data.data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchCategories();
  }, []);

  if (loading)
    return (
      <div className="d-flex justify-content-center mt-5">
        <Spinner animation="border" />
      </div>
    );

  return (
    <Container className="mt-4">
      <Row>
        {categories.map((category) => (
          <Col key={category._id} xs={12} md={4} lg={3} className="mb-4">
            <Card>
              <Card.Body className="text-center">
                <Card.Title>{category.name}</Card.Title>
                <Button
                  as={Link}
                  to={`/categories/${category._id}`}
                  variant="primary"
                >
                  View Products
                </Button>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
}
