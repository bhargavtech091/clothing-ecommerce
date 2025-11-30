import React from 'react';
import { Link } from 'react-router-dom';

export default function Home(){
  return (
    <div style={{ padding: 20 }}>
      <h1>Welcome to ClothCo</h1>
      <p><Link to="/products">Shop Products</Link></p>
    </div>
  );
}
