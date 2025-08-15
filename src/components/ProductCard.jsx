import React, { useState } from "react";
import { Card, Button } from "react-bootstrap";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";
import { useWishlist } from "../context/WishlistContext.jsx";
import { toast } from "react-toastify";

export default function ProductCard({ product }) {
  const [imgError, setImgError] = useState(false);
  const { addToCart } = useCart();
  const { wishlistItems, toggleWishlist } = useWishlist();

  const inWishlist = wishlistItems.some(
    (item) => (item.id || item._id) === (product.id || product._id)
  );

  const productImage = imgError
    ? "/placeholder.png"
    : product.image || product.images?.[0] || "/placeholder.png";

  return (
    <Card className="h-100">
      <Card.Img
        variant="top"
        src={productImage}
        alt={product.title || product.name}
        style={{ height: "200px", objectFit: "cover" }}
        onError={() => setImgError(true)}
      />
      <Card.Body className="d-flex flex-column">
        <Card.Title>{product.title || product.name}</Card.Title>
        <Card.Text>{product.price}$</Card.Text>
        <div className="mt-auto d-flex justify-content-between">
          <Button
            variant={inWishlist ? "danger" : "outline-danger"}
            onClick={() => toggleWishlist(product)}
          >
            ♥
          </Button>
          <Button as={Link} to={`/product/${product.id || product._id}`} variant="primary">
            Details
          </Button>
          <Button
            variant="success"
            onClick={() => {
              addToCart(product);
              toast.success("Added to cart");
            }}
          >
            Add
          </Button>
        </div>
      </Card.Body>
    </Card>
  );
}
