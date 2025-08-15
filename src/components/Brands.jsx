import React, { useEffect, useState } from "react";
import axios from "axios";
import { Container, Row, Col, Card } from "react-bootstrap";
import { Link } from "react-router-dom";

export default function Brands() {
  const [brands, setBrands] = useState([]);

  useEffect(() => {
    const fetchBrands = async () => {
      try {
        const res = await axios.get("https://ecommerce.routemisr.com/api/v1/brands");
        setBrands(res.data.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchBrands();
  }, []);

  return (
    <Container className="my-4">
      <Row>
        {brands.map(brand => (
          <Col key={brand._id} sm={6} md={4} lg={3} className="mb-4">
            <Link to={`/brands/${brand._id}`}>
              <Card>
                <Card.Img src={brand.image || "/placeholder.png"} style={{ height: "200px", objectFit: "cover" }} />
                <Card.Body>
                  <Card.Title>{brand.name}</Card.Title>
                </Card.Body>
              </Card>
            </Link>
          </Col>
        ))}
      </Row>
    </Container>
  );
}
