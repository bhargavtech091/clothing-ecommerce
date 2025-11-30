import React, { useEffect, useState } from 'react';
import api from '../services/api';

export default function OrdersPage(){
  const [orders, setOrders] = useState([]);
  useEffect(()=>{
    const load = async () => {
      const res = await api.get('/orders');
      setOrders(res.data);
    };
    load();
  }, []);
  return (
    <div style={{ padding: 20 }}>
      <h2>Your Orders</h2>
      {orders.length === 0 ? <p>No orders yet</p> : orders.map(o => (
        <div key={o._id} style={{ border: '1px solid #eee', padding: 10, marginBottom:10 }}>
          <div><strong>Order ID:</strong> {o._id}</div>
          <div><strong>Date:</strong> {new Date(o.orderDate).toLocaleString()}</div>
          <div><strong>Total:</strong> ₹{o.totalPrice}</div>
          <ul>
            {o.items.map(it => <li key={it.product}>{it.name} — size {it.size} — qty {it.quantity}</li>)}
          </ul>
        </div>
      ))}
    </div>
  );
}
