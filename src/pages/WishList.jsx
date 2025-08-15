import React from "react";
import { Container, Row, Col, Card, Button } from "react-bootstrap";
import { useWishlist } from "../context/WishlistContext.jsx";

export default function WishList() {
  const { wishlistItems, toggleWishlist } = useWishlist();

  if (!wishlistItems || wishlistItems.length === 0)
    return (
      <Container className="mt-5 text-center">
        <h3>Your Wishlist is Empty</h3>
      </Container>
    );

  return (
    <Container className="mt-4">
      <Row>
        {wishlistItems.map((item) => (
          <Col key={item.id || item._id} xs={12} md={4} lg={3} className="mb-4">
            <Card>
              <Card.Img
                variant="top"
                src={item.image || item.images?.[0] || "/placeholder.png"}
                alt={item.title || item.name}
                style={{ height: "200px", objectFit: "cover" }}
              />
              <Card.Body className="d-flex flex-column">
                <Card.Title>{item.title || item.name}</Card.Title>
                <Card.Text>{item.price}$</Card.Text>
                <Button
                  variant="danger"
                  onClick={() => toggleWishlist(item)}
                >
                  Remove from Wishlist
                </Button>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
}
