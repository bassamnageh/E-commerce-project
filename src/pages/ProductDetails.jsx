import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Container, Row, Col, Button, Spinner } from "react-bootstrap";
import axios from "axios";
import { useCart } from "../context/CartContext.jsx";
import { useWishlist } from "../context/WishlistContext.jsx";
import { toast } from "react-toastify";

export default function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [imgError, setImgError] = useState(false);

  const { addToCart } = useCart();
  const { wishlistItems, toggleWishlist } = useWishlist();

  const inWishlist = wishlistItems.some(item => item.id === id || item._id === id);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        const res = await axios.get(`https://ecommerce.routemisr.com/api/v1/products/${id}`);
        setProduct(res.data.data);
      } catch (err) {
        console.error("Error fetching product", err);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  if (loading) return (
    <Container className="text-center py-5">
      <Spinner animation="border" />
    </Container>
  );

  if (!product) return (
    <Container className="text-center py-5">
      <h4>Product not found</h4>
    </Container>
  );

  return (
    <Container className="py-5">
      <Row>
        <Col md={6}>
          <img
            src={imgError ? "/placeholder.png" : product.image}
            alt={product.title}
            className="img-fluid"
            onError={() => setImgError(true)}
            style={{ maxHeight: "400px", objectFit: "cover" }}
          />
        </Col>
        <Col md={6}>
          <h2>{product.title}</h2>
          <p>{product.description || "No description available."}</p>
          <h4>{product.price} $</h4>
          <div className="d-flex gap-2 mt-3">
            <Button
              variant={inWishlist ? "danger" : "outline-danger"}
              onClick={() => toggleWishlist(product)}
            >
              ♥
            </Button>
            <Button
              variant="success"
              onClick={() => { addToCart(product); toast.success("Added to cart"); }}
            >
              Add to Cart
            </Button>
          </div>
        </Col>
      </Row>
    </Container>
  );
}
