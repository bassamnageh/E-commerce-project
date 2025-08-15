import React from "react";
import { Container } from "react-bootstrap";
import { useCart } from "../context/CartContext";

export default function Checkout() {
  const { cartItems, totalPrice } = useCart();

  if (cartItems.length === 0) return <Container className="mt-5"><h3>Cart is empty</h3></Container>;

  return (
    <Container className="mt-4">
      <h3>Checkout</h3>
      <p>Total Amount: ${totalPrice}</p>
      <button className="btn btn-success">Pay Now</button>
    </Container>
  );
}
