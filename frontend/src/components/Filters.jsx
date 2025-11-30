import React, { useState } from 'react';

export default function Filters({ onApply }) {
  const [q, setQ] = useState('');
  const [category, setCategory] = useState('');
  const [size, setSize] = useState('');
  const [min, setMin] = useState('');
  const [max, setMax] = useState('');

  const apply = () => onApply({ q, category, size, priceMin: min, priceMax: max });

  return (
    <div style={{ marginBottom: 12 }}>
      <input placeholder="Search" value={q} onChange={e => setQ(e.target.value)} />
      <select value={category} onChange={e => setCategory(e.target.value)}>
        <option value="">All</option><option value="Men">Men</option><option value="Women">Women</option><option value="Kids">Kids</option>
      </select>
      <select value={size} onChange={e => setSize(e.target.value)}>
        <option value="">Any size</option><option>S</option><option>M</option><option>L</option><option>XL</option>
      </select>
      <input placeholder="min" value={min} onChange={e=>setMin(e.target.value)} style={{width:70}}/>
      <input placeholder="max" value={max} onChange={e=>setMax(e.target.value)} style={{width:70}}/>
      <button onClick={apply}>Apply</button>
    </div>
  );
}
