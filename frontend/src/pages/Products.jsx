import React, { useEffect, useState } from 'react';
import api from '../services/api';
import ProductCard from '../components/ProductCard';
import Filters from '../components/Filters';

export default function Products() {
  const [products, setProducts] = useState([]);
  const [pages, setPages] = useState(1);
  const [page, setPage] = useState(1);
  const [filters, setFilters] = useState({});

  useEffect(() => {
    const load = async () => {
      const params = { page, limit: 12, ...filters };
      const res = await api.get('/products', { params });
      setProducts(res.data.products);
      setPages(res.data.pages);
    };
    load();
  }, [page, filters]);

  return (
    <div style={{ padding: 20 }}>
      <h2>Products</h2>
      <Filters onApply={(f)=>{ setFilters(f); setPage(1); }} />
      <div style={{ display:'grid', gridTemplateColumns:'repeat(4, 1fr)', gap:12 }}>
        {products.map(p => <ProductCard key={p._id} product={p} />)}
      </div>
      <div style={{ marginTop:12 }}>
        {Array.from({ length: pages }).map((_,i)=>
          <button key={i} disabled={page===i+1} onClick={()=>setPage(i+1)}>{i+1}</button>
        )}
      </div>
    </div>
  );
}
