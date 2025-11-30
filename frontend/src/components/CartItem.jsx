import React from 'react';

export default function CartItem({ item, productData, onRemove }) {
  return (
    <div style={{ display:'flex', gap:12, borderBottom:'1px solid #eee', padding:8 }}>
      <img src={productData?.image} alt="" style={{ width:80, height:80, objectFit:'cover' }} />
      <div style={{flex:1}}>
        <div><strong>{productData?.name}</strong></div>
        <div>Size: {item.size} | Qty: {item.quantity}</div>
      </div>
      <div>
        <div>₹{productData?.price}</div>
        <button onClick={() => onRemove(item)}>Remove</button>
      </div>
    </div>
  );
}
