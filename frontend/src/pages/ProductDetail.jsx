import React, { useEffect, useState, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../services/api';
import { CartContext } from '../context/CartContext';

export default function ProductDetail(){
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [size, setSize] = useState('');
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useContext(CartContext);
  const nav = useNavigate();

  useEffect(() => {
    api.get(`/products/${id}`).then(res => setProduct(res.data));
  }, [id]);

  if (!product) return <div>Loading...</div>;

  const onAdd = async () => {
    await addToCart({ product: product._id, size, quantity });
    nav('/cart');
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>{product.name}</h2>
      <img src={product.image} alt={product.name} style={{ width: 300 }} />
      <p>{product.description}</p>
      <p>₹{product.price}</p>
      <div>
        <select value={size} onChange={e=>setSize(e.target.value)}>
          <option value="">Select size</option>
          {product.sizes.map(s => <option key={s} value={s}>{s}</option>)}
        </select>
        <input type="number" min="1" value={quantity} onChange={e=>setQuantity(e.target.value)} />
      </div>
      <button disabled={!size} onClick={onAdd}>Add to cart</button>
    </div>
  );
}
