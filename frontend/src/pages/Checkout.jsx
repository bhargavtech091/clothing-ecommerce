import React, { useContext, useState, useEffect } from 'react';
import { CartContext } from '../context/CartContext';
import api from '../services/api';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

export default function Checkout(){
  const { items, clearCartLocal } = useContext(CartContext);
  const { user } = useContext(AuthContext);
  const nav = useNavigate();
  const [processing, setProcessing] = useState(false);

  useEffect(() => {
    if (!user) nav('/login');
  }, [user]);

  const placeOrder = async () => {
    setProcessing(true);
    try {
      const res = await api.post('/orders/checkout', { items });
      clearCartLocal();
      nav(`/order-success/${res.data.orderId}`);
    } catch (err) {
      console.error(err);
      alert('Checkout failed');
    } finally {
      setProcessing(false);
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Checkout</h2>
      <p>Items: {items.length}</p>
      <button onClick={placeOrder} disabled={processing || !items.length}>Place Order (mock)</button>
    </div>
  );
}
