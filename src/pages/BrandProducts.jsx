import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Container, Row, Col, Spinner, Alert } from "react-bootstrap";
import axios from "axios";
import ProductCard from "../components/ProductCard.jsx";

export default function BrandProducts() {
  const { brandId } = useParams();
  const [products, setProducts] = useState([]);
  const [brandName, setBrandName] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchBrandProducts = async () => {
      try {
        setLoading(true);
        const { data } = await axios.get(
          `https://ecommerce.routemisr.com/api/v1/products?brand=${brandId}`
        );
        setProducts(data.data);

        if (data.data.length > 0) {
          setBrandName(data.data[0].brand.name);
        }
      } catch (err) {
        setError("Failed to load brand products.");
      } finally {
        setLoading(false);
      }
    };
    fetchBrandProducts();
  }, [brandId]);

  if (loading) return <div className="text-center py-5"><Spinner animation="border" /></div>;
  if (error) return <Container className="py-5"><Alert variant="danger">{error}</Alert></Container>;

  return (
    <Container className="py-5">
      <h2 className="mb-4 text-center">
        {brandName ? `Products by ${brandName}` : "Brand Products"}
      </h2>
      <Row>
        {products.length > 0 ? (
          products.map((product) => (
            <Col key={product._id} sm={6} md={4} lg={3} className="mb-4">
              <ProductCard product={product} />
            </Col>
          ))
        ) : (
          <Col>
            <Alert variant="info">No products found for this brand.</Alert>
          </Col>
        )}
      </Row>
    </Container>
  );
}
