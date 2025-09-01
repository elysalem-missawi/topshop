// src/pages/ProductDetails.js
import React from 'react';

const ProductDetails = ({ product, onNavigate }) => {
  if (!product) return <div>المنتج غير موجود</div>;

  return (
    <div className="product-details">
      <button onClick={() => onNavigate('products')}>
        العودة إلى المنتجات
      </button>
      
      <img src={product.image} alt={product.name} />
      <h2>{product.name}</h2>
      <p>السعر: {product.price} ريال</p>
      <p>التصنيف: {product.category}</p>
      <p>{product.description}</p>
    </div>
  );
};

// تأكد من التصدير بشكل صحيح
export default ProductDetails;