import React from 'react';
import { useParams, Link } from 'react-router-dom';

export default function OrderSuccess(){
  const { id } = useParams();
  return (
    <div style={{ padding: 20 }}>
      <h2>Order placed!</h2>
      <p>Your order id: <strong>{id}</strong></p>
      <p>We've sent a confirmation email (if your account has an email configured).</p>
      <Link to="/products">Continue shopping</Link>
    </div>
  );
}
