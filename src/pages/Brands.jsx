import React, { useEffect, useState } from "react";
import axios from "axios";
import { Container, Row, Col, Spinner, Card, Button } from "react-bootstrap";
import { Link } from "react-router-dom";

export default function Brands() {
  const [brands, setBrands] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchBrands = async () => {
      try {
        setLoading(true);
        const res = await axios.get("https://ecommerce.routemisr.com/api/v1/brands");
        setBrands(res.data.data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchBrands();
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
        {brands.map((brand) => (
          <Col key={brand._id} xs={12} md={4} lg={3} className="mb-4">
            <Card>
              <Card.Body className="text-center">
                <Card.Title>{brand.name}</Card.Title>
                <Button as={Link} to={`/brands/${brand._id}`} variant="primary">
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
