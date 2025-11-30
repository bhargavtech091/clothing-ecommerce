import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { CartContext } from '../context/CartContext';

export default function Navbar(){
  const { user, logout } = useContext(AuthContext);
  const { items } = useContext(CartContext);
  const count = items.reduce((s,i) => s + Number(i.quantity), 0);

  return (
    <nav style={{ padding: 12, borderBottom: '1px solid #ddd', display:'flex', justifyContent:'space-between' }}>
      <div>
        <Link to="/">ClothCo</Link> {' | '}
        <Link to="/products">Products</Link>
      </div>
      <div>
        <Link to="/cart">Cart ({count})</Link> {' | '}
        {user ? (
          <>
            <span>Hi, {user.name}</span> {' '}
            <button onClick={logout}>Logout</button> {' '}
            <Link to="/orders">Orders</Link>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link> {' / '}
            <Link to="/register">Register</Link>
          </>
        )}
      </div>
    </nav>
  );
}
