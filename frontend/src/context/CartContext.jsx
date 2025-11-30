import React, { createContext, useState, useEffect, useContext } from 'react';
import api from '../services/api';
import { AuthContext } from './AuthContext';

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const { user } = useContext(AuthContext);
  const [items, setItems] = useState(() => JSON.parse(localStorage.getItem('cart') || '[]'));

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(items));
  }, [items]);

  useEffect(() => {
    const syncCart = async () => {
      if (user) {
        const local = JSON.parse(localStorage.getItem('cart') || '[]');
        if (local.length) {
          await api.post('/cart/save', { cart: local });
        }
        const res = await api.get('/cart');
        setItems(res.data.map(ci => ({ product: ci.product._id, size: ci.size, quantity: ci.quantity })));
        localStorage.removeItem('cart');
      } else {
        setItems(JSON.parse(localStorage.getItem('cart') || '[]'));
      }
    };
    syncCart();
  }, [user]);

  const addToCart = async ({ product, size, quantity = 1 }) => {
    if (user) {
      await api.post('/cart/add', { productId: product, size, quantity });
      const res = await api.get('/cart');
      setItems(res.data.map(ci => ({ product: ci.product._id, size: ci.size, quantity: ci.quantity })));
    } else {
      const idx = items.findIndex(i => i.product === product && i.size === size);
      const newItems = [...items];
      if (idx >= 0) newItems[idx].quantity += Number(quantity);
      else newItems.push({ product, size, quantity: Number(quantity) });
      setItems(newItems);
    }
  };

  const removeItem = async ({ product, size }) => {
    if (user) {
      await api.post('/cart/remove', { productId: product, size });
      const res = await api.get('/cart');
      setItems(res.data.map(ci => ({ product: ci.product._id, size: ci.size, quantity: ci.quantity })));
    } else {
      setItems(items.filter(i => !(i.product === product && i.size === size)));
    }
  };

  const clearCartLocal = () => {
    setItems([]);
    localStorage.removeItem('cart');
  };

  return (
    <CartContext.Provider value={{ items, addToCart, removeItem, setItems, clearCartLocal }}>
      {children}
    </CartContext.Provider>
  );
};
