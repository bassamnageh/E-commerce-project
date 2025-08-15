import React from "react";
import { Container, Row, Col, Button, Table } from "react-bootstrap";
import { useCart } from "../context/CartContext.jsx";

export default function Cart() {
  const { cartItems, increase, decrease, removeFromCart, clearCart } = useCart();

  const totalPrice = cartItems.reduce(
    (acc, item) => acc + (item.price || 0) * (item.quantity || 1),
    0
  );

  if (cartItems.length === 0)
    return (
      <Container className="mt-5 text-center">
        <h3>Your Cart is Empty</h3>
      </Container>
    );

  return (
    <Container className="mt-4">
      <Table striped bordered hover>
        <thead>
          <tr>
            <th>Product</th>
            <th>Price</th>
            <th>Quantity</th>
            <th>Total</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {cartItems.map((item) => (
            <tr key={item.id || item._id}>
              <td>
                <img
                  src={item.image || item.images?.[0] || "/placeholder.png"}
                  alt={item.title || item.name}
                  style={{ width: "80px", height: "80px", objectFit: "cover" }}
                />
                <span className="ms-2">{item.title || item.name}</span>
              </td>
              <td>{item.price}$</td>
              <td>
                <Button variant="secondary" size="sm" onClick={() => decrease(item.id || item._id)}>
                  -
                </Button>
                <span className="mx-2">{item.quantity}</span>
                <Button variant="secondary" size="sm" onClick={() => increase(item.id || item._id)}>
                  +
                </Button>
              </td>
              <td>{(item.price || 0) * (item.quantity || 1)}$</td>
              <td>
                <Button variant="danger" size="sm" onClick={() => removeFromCart(item.id || item._id)}>
                  Remove
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
      <h4>Total: {totalPrice}$</h4>
      <Button variant="danger" onClick={clearCart} className="me-2">
        Clear Cart
      </Button>
      <Button variant="success" href="/payment">
        Checkout
      </Button>
    </Container>
  );
}
