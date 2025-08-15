import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Container, Row, Col, Spinner, Alert } from "react-bootstrap";
import axios from "axios";
import ProductCard from "../components/ProductCard.jsx";

export default function CategoryProducts() {
  const { categoryId } = useParams();
  const [products, setProducts] = useState([]);
  const [categoryName, setCategoryName] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchCategoryProducts = async () => {
      try {
        setLoading(true);
        const { data } = await axios.get(
          `https://ecommerce.routemisr.com/api/v1/products?category=${categoryId}`
        );
        setProducts(data.data);

        if (data.data.length > 0) {
          setCategoryName(data.data[0].category.name);
        }
      } catch (err) {
        setError("Failed to load category products.");
      } finally {
        setLoading(false);
      }
    };
    fetchCategoryProducts();
  }, [categoryId]);

  if (loading) return <div className="text-center py-5"><Spinner animation="border" /></div>;
  if (error) return <Container className="py-5"><Alert variant="danger">{error}</Alert></Container>;

  return (
    <Container className="py-5">
      <h2 className="mb-4 text-center">
        {categoryName ? `Products in ${categoryName}` : "Category Products"}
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
            <Alert variant="info">No products found for this category.</Alert>
          </Col>
        )}
      </Row>
    </Container>
  );
}
