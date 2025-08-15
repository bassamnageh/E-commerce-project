import React, { useEffect, useState } from "react";
import axios from "axios";
import { Container, Row, Col, Spinner } from "react-bootstrap";
import ProductCard from "../components/ProductCard.jsx";
import { useLocation } from "react-router-dom";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);

        // قراءة الـ query params للفلاتر
        const params = new URLSearchParams(location.search);
        const category = params.get("category");
        const brand = params.get("brand");

        let url = "https://ecommerce.routemisr.com/api/v1/products";
        if (category) url += `?category=${category}`;
        if (brand) url += `${category ? "&" : "?"}brand=${brand}`;

        const res = await axios.get(url);
        setProducts(res.data.data);
      } catch (error) {
        console.error("Error fetching products", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, [location.search]);

  if (loading)
    return (
      <div className="d-flex justify-content-center mt-5">
        <Spinner animation="border" />
      </div>
    );

  return (
    <Container className="mt-4">
      <Row>
        {products.map((product) => (
          <Col key={product.id || product._id} xs={12} md={4} lg={3} className="mb-4">
            <ProductCard product={product} />
          </Col>
        ))}
      </Row>
    </Container>
  );
}
