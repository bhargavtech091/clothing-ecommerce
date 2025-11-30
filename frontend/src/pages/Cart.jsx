import React, { useContext, useEffect, useState } from 'react';
import { CartContext } from '../context/CartContext';
import api from '../services/api';
import CartItem from '../components/CartItem';
import { useNavigate } from 'react-router-dom';

export default function Cart() {
  const { items, removeItem, setItems } = useContext(CartContext);
  const [productsMap, setProductsMap] = useState({});
  const nav = useNavigate();

  useEffect(() => {
    const loadProducts = async () => {
      const res = await api.get('/products', { params: { limit: 100 } });
      const map = {};
      res.data.products.forEach(p => map[p._id] = p);
      setProductsMap(map);
    };
    loadProducts();
  }, []);

  const onRemove = (item) => {
    removeItem({ product: item.product, size: item.size });
  };

  const total = items.reduce((s, it) => s + ((productsMap[it.product]?.price || 0) * it.quantity), 0);

  return (
    <div style={{ padding: 20 }}>
      <h2>Cart</h2>
      {items.length === 0 ? <p>Empty</p> : items.map((it, idx) => (
        <CartItem key={idx} item={it} productData={productsMap[it.product]} onRemove={onRemove} />
      ))}
      <h3>Total: ₹{total}</h3>
      <button onClick={() => nav('/checkout')} disabled={!items.length}>Checkout</button>
    </div>
  );
}
