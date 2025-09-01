// src/pages/Brands.js
import React, { useState } from 'react';
import './Brands.css';

const Brands = ({ onNavigate, onViewProduct }) => {
  const [selectedLetter, setSelectedLetter] = useState('A');
  const [searchTerm, setSearchTerm] = useState('');

  // بيانات الماركات (يمكن استبدالها ببيانات حقيقية من API)
  const brandsData = [
    { id: 1, name: 'Apple', logo: '🍎', category: 'إلكترونيات', products: 45 },
    { id: 2, name: 'Samsung', logo: '📱', category: 'إلكترونيات', products: 38 },
    { id: 3, name: 'Nike', logo: '👟', category: 'رياضة', products: 67 },
    { id: 4, name: 'Adidas', logo: '🏃', category: 'رياضة', products: 52 },
    { id: 5, name: 'Sony', logo: '🎮', category: 'إلكترونيات', products: 29 },
    { id: 6, name: 'LG', logo: '📺', category: 'أجهزة منزلية', products: 31 },
    { id: 7, name: 'Dell', logo: '💻', category: 'كمبيوتر', products: 24 },
    { id: 8, name: 'HP', logo: '🖨️', category: 'كمبيوتر', products: 27 },
    { id: 9, name: 'Canon', logo: '📷', category: 'كاميرات', products: 19 },
    { id: 10, name: 'Nikon', logo: '🎥', category: 'كاميرات', products: 16 },
    { id: 11, name: 'Philips', logo: '💡', category: 'أجهزة منزلية', products: 42 },
    { id: 12, name: 'Bosch', logo: '🔧', category: 'أجهزة منزلية', products: 35 },
    { id: 13, name: 'Zara', logo: '👕', category: 'ملابس', products: 89 },
    { id: 14, name: 'H&M', logo: '👚', category: 'ملابس', products: 76 },
    { id: 15, name: 'Levi\'s', logo: '👖', category: 'ملابس', products: 43 },
    { id: 16, name: 'Puma', logo: '🐆', category: 'رياضة', products: 38 },
    { id: 17, name: 'Under Armour', logo: '⚡', category: 'رياضة', products: 29 },
    { id: 18, name: 'Toshiba', logo: '🔌', category: 'إلكترونيات', products: 22 },
    { id: 19, name: 'Lenovo', logo: '💾', category: 'كمبيوتر', products: 26 },
    { id: 20, name: 'Asus', logo: '🎯', category: 'كمبيوتر', products: 21 }
  ];

  // حروف الأبجدية للتصفية
  const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

  // تصفية الماركات حسب الحرف المختار وكلمة البحث
  const filteredBrands = brandsData.filter(brand => {
    const matchesLetter = selectedLetter === 'ALL' || brand.name.charAt(0).toUpperCase() === selectedLetter;
    const matchesSearch = brand.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         brand.category.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesLetter && matchesSearch;
  });

  // تجميع الماركات حسب التصنيف
  const categories = [...new Set(brandsData.map(brand => brand.category))];

  return (
    <div className="brands-page">
      <div className="container">
        {/* عنوان الصفحة */}
        <div className="page-header">
          <h1>الماركات في TopShop</h1>
          <p>اكتشف أفضل الماركات العالمية والعربية</p>
        </div>

        {/* شريط البحث */}
        <div className="brands-search">
          <input
            type="text"
            placeholder="ابحث عن ماركة..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>

        {/* تصفية حسب الحروف */}
        <div className="alphabet-filter">
          <div className="filter-buttons">
            <button
              className={selectedLetter === 'ALL' ? 'active' : ''}
              onClick={() => setSelectedLetter('ALL')}
            >
              الكل
            </button>
            {alphabet.map(letter => (
              <button
                key={letter}
                className={selectedLetter === letter ? 'active' : ''}
                onClick={() => setSelectedLetter(letter)}
              >
                {letter}
              </button>
            ))}
          </div>
        </div>

        {/* إحصائيات سريعة */}
        <div className="brands-stats">
          <div className="stat-card">
            <h3>{brandsData.length}+</h3>
            <p>ماركة متاحة</p>
          </div>
          <div className="stat-card">
            <h3>{categories.length}</h3>
            <p>تصنيف مختلف</p>
          </div>
          <div className="stat-card">
            <h3>{brandsData.reduce((sum, brand) => sum + brand.products, 0)}+</h3>
            <p>منتج مختلف</p>
          </div>
        </div>

        {/* التصنيفات */}
        <div className="categories-section">
          <h2>التصنيفات</h2>
          <div className="categories-grid">
            {categories.map(category => (
              <div key={category} className="category-card">
                <h3>{category}</h3>
                <p>
                  {brandsData.filter(brand => brand.category === category).length} ماركة
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* قائمة الماركات */}
        <div className="brands-section">
          <h2>جميع الماركات</h2>
          {filteredBrands.length > 0 ? (
            <div className="brands-grid">
              {filteredBrands.map(brand => (
                <div key={brand.id} className="brand-card">
                  <div className="brand-logo">
                    <span className="logo-icon">{brand.logo}</span>
                  </div>
                  <div className="brand-info">
                    <h3>{brand.name}</h3>
                    <p className="brand-category">{brand.category}</p>
                    <p className="brand-products">{brand.products} منتج</p>
                  </div>
                  <button
                    className="view-brand-btn"
                    onClick={() => onNavigate('products')}
                  >
                    عرض المنتجات
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div className="no-brands">
              <p>لا توجد ماركات تطابق بحثك</p>
              <button onClick={() => {
                setSearchTerm('');
                setSelectedLetter('ALL');
              }}>
                عرض جميع الماركات
              </button>
            </div>
          )}
        </div>

        {/* الماركات المميزة */}
        <div className="featured-brands">
          <h2>ماركات مميزة</h2>
          <div className="featured-grid">
            {brandsData.slice(0, 6).map(brand => (
              <div key={brand.id} className="featured-brand-card">
                <div className="featured-logo">
                  <span className="logo-icon">{brand.logo}</span>
                </div>
                <h3>{brand.name}</h3>
                <button
                  className="featured-btn"
                  onClick={() => onNavigate('products')}
                >
                  اكتشف
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Brands;