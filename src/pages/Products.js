// src/pages/Products.js
import React, { useState } from 'react';
import { productsData, categories } from '../data/productsData';
import { useCart } from '../context/CartContext';
import './Products.css';

const Products = ({ onViewProduct, onNavigate }) => {
  const { addToCart } = useCart();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('الكل');

  // تصفية المنتجات حسب البحث والفئة
  const filteredProducts = productsData.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         product.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'الكل' || 
                          product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleViewDetails = (product) => {
    onViewProduct(product);
    onNavigate('product-details');
  };

  const handleAddToCart = (product) => {
    addToCart(product);
    alert('تمت إضافة المنتج إلى السلة!');
  };

  return (
    <div className="products-page">
      <h2>جميع المنتجات</h2>
      
      <div className="filters">
        <div className="search-filter">
          <input
            type="text"
            placeholder="ابحث عن منتج..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>
        
        <div className="category-filter">
          <label>التصنيف:</label>
          <select 
            value={selectedCategory} 
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="category-select"
          >
            {categories.map(category => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="products-grid">
        {filteredProducts.map(product => (
          <div key={product.id} className="product-card">
            <img src={product.image} alt={product.name} className="product-image" />
            <div className="product-info">
              <h3 className="product-name">{product.name}</h3>
              <p className="product-price">{product.price} ريال</p>
              <p className="product-category">التصنيف: {product.category}</p>
              <p className="product-description">{product.description}</p>
            </div>
            
            <div className="product-actions">
              <button 
                className="details-btn"
                onClick={() => handleViewDetails(product)}
              >
                التفاصيل
              </button>
              <button 
                className="add-to-cart-btn"
                onClick={() => handleAddToCart(product)}
              >
                أضف إلى السلة
              </button>
            </div>
          </div>
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <div className="no-products">
          <p>لا توجد منتجات تطابق بحثك</p>
          <button onClick={() => {
            setSearchTerm('');
            setSelectedCategory('الكل');
          }}>
            عرض جميع المنتجات
          </button>
        </div>
      )}

      <div className="products-count">
        <p>عرض {filteredProducts.length} من أصل {productsData.length} منتج</p>
      </div>
    </div>
  );
};

export default Products;