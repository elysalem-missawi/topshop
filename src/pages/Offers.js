// src/pages/Offers.js
import React, { useState, useEffect } from 'react';
import { productsData } from '../data/productsData';
import { useCart } from '../context/CartContext';
import './Offers.css';

const Offers = ({ onNavigate, onViewProduct }) => {
  const { addToCart } = useCart();
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('discount');
  const [currentOffers, setCurrentOffers] = useState([]);

  // إنشاء عروض خاصة مع خصومات
  useEffect(() => {
    const offersWithDiscount = productsData.map(product => ({
      ...product,
      discount: Math.floor(Math.random() * 50) + 10, // خصم عشوائي بين 10% إلى 60%
      originalPrice: Math.round(product.price * (1 + Math.random() * 0.3)), // سعر أصلي أعلى
      limitedTime: Math.random() > 0.5, // عرض محدود الوقت
      featured: Math.random() > 0.7 // عرض مميز
    })).filter(product => product.discount >= 15); // عرض فقط المنتجات ذات الخصم 15% أو أكثر

    setCurrentOffers(offersWithDiscount);
  }, []);

  // التصنيفات المتاحة
  const categories = ['all', ...new Set(productsData.map(product => product.category))];

  // تصفية العروض
  const filteredOffers = currentOffers.filter(offer => {
    if (selectedCategory === 'all') return true;
    return offer.category === selectedCategory;
  });

  // ترتيب العروض
  const sortedOffers = [...filteredOffers].sort((a, b) => {
    switch (sortBy) {
      case 'discount':
        return b.discount - a.discount;
      case 'price-low':
        return a.price - b.price;
      case 'price-high':
        return b.price - a.price;
      case 'newest':
        return b.id - a.id;
      default:
        return 0;
    }
  });

  const handleQuickAdd = (product) => {
    addToCart(product);
    showToast('✅ تمت إضافة المنتج إلى السلة!');
  };

  const handleViewDetails = (product) => {
    if (onViewProduct && typeof onViewProduct === 'function') {
      onViewProduct(product);
    }
  };

  const showToast = (message) => {
    // يمكن تنفيذ نظام إشعارات هنا
    alert(message);
  };

  return (
    <div className="offers-page">
      <div className="container">
        {/* عنوان الصفحة */}
        <div className="page-header">
          <h1>العروض الخاصة في TopShop</h1>
          <p>استفد من أفضل العروض والخصومات الحصرية</p>
          <div className="offers-count">
            <span>{sortedOffers.length} عرض خاص</span>
          </div>
        </div>

        {/* الفلاتر والترتيب */}
        <div className="offers-filters">
          <div className="filter-section">
            <label>التصنيف:</label>
            <select 
              value={selectedCategory} 
              onChange={(e) => setSelectedCategory(e.target.value)}
            >
              {categories.map(category => (
                <option key={category} value={category}>
                  {category === 'all' ? 'جميع التصنيفات' : category}
                </option>
              ))}
            </select>
          </div>

          <div className="filter-section">
            <label>ترتيب حسب:</label>
            <select 
              value={sortBy} 
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="discount">أعلى خصم</option>
              <option value="price-low">السعر: من الأقل للأعلى</option>
              <option value="price-high">السعر: من الأعلى للأقل</option>
              <option value="newest">الأحدث</option>
            </select>
          </div>
        </div>

        {/* عروض مميزة */}
        {sortedOffers.filter(offer => offer.featured).length > 0 && (
          <div className="featured-offers-section">
            <h2>عروض مميزة 🔥</h2>
            <div className="featured-offers-grid">
              {sortedOffers.filter(offer => offer.featured).slice(0, 3).map(offer => (
                <div key={offer.id} className="featured-offer-card">
                  <div className="offer-badges">
                    {offer.limitedTime && <span className="badge time-limited">⏰ محدود الوقت</span>}
                    <span className="badge featured">⭐ مميز</span>
                  </div>
                  <img src={offer.image} alt={offer.name} />
                  <div className="offer-content">
                    <h3>{offer.name}</h3>
                    <div className="price-container">
                      <span className="original-price">{offer.originalPrice} ريال</span>
                      <span className="sale-price">{offer.price} ريال</span>
                      <span className="discount-percent">-{offer.discount}%</span>
                    </div>
                    <p className="category">{offer.category}</p>
                    <div className="offer-actions">
                      <button 
                        className="view-details-btn"
                        onClick={() => handleViewDetails(offer)}
                      >
                        التفاصيل
                      </button>
                      <button 
                        className="add-to-cart-btn"
                        onClick={() => handleQuickAdd(offer)}
                      >
                        أضف إلى السلة
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* جميع العروض */}
        <div className="all-offers-section">
          <h2>جميع العروض</h2>
          {sortedOffers.length > 0 ? (
            <div className="offers-grid">
              {sortedOffers.map(offer => (
                <div key={offer.id} className="offer-card">
                  <div className="offer-badges">
                    {offer.limitedTime && <span className="badge time-limited">⏰ محدود</span>}
                    {offer.featured && <span className="badge featured">⭐</span>}
                    <span className="badge discount">-{offer.discount}%</span>
                  </div>
                  
                  <img src={offer.image} alt={offer.name} />
                  
                  <div className="offer-info">
                    <h3>{offer.name}</h3>
                    <p className="category">{offer.category}</p>
                    
                    <div className="price-container">
                      <span className="original-price">{offer.originalPrice} ريال</span>
                      <span className="sale-price">{offer.price} ريال</span>
                    </div>

                    <div className="savings">
                      وفرت <span className="savings-amount">{offer.originalPrice - offer.price} ريال</span>
                    </div>

                    <div className="progress-bar">
                      <div 
                        className="progress-fill" 
                        style={{ width: `${Math.random() * 100}%` }}
                      ></div>
                      <span>باقي {Math.floor(Math.random() * 20) + 5} فقط</span>
                    </div>
                  </div>

                  <div className="offer-actions">
                    <button 
                      className="view-btn"
                      onClick={() => handleViewDetails(offer)}
                    >
                      التفاصيل
                    </button>
                    <button 
                      className="add-btn"
                      onClick={() => handleQuickAdd(offer)}
                    >
                      أضف إلى السلة
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="no-offers">
              <p>لا توجد عروض متاحة حالياً</p>
              <button onClick={() => setSelectedCategory('all')}>
                عرض جميع العروض
              </button>
            </div>
          )}
        </div>

        {/* عروض سريعة تنتهي قريباً */}
        {sortedOffers.filter(offer => offer.limitedTime).length > 0 && (
          <div className="limited-time-section">
            <h2>⏰ عروض تنتهي قريباً</h2>
            <div className="countdown-grid">
              {sortedOffers.filter(offer => offer.limitedTime).slice(0, 4).map(offer => (
                <div key={offer.id} className="countdown-card">
                  <img src={offer.image} alt={offer.name} />
                  <div className="countdown-content">
                    <h3>{offer.name}</h3>
                    <div className="countdown-timer">
                      <div className="time-unit">
                        <span>02</span>
                        <small>ساعات</small>
                      </div>
                      <div className="time-unit">
                        <span>45</span>
                        <small>دقائق</small>
                      </div>
                      <div className="time-unit">
                        <span>18</span>
                        <small>ثواني</small>
                      </div>
                    </div>
                    <button 
                      className="quick-buy-btn"
                      onClick={() => handleQuickAdd(offer)}
                    >
                      اشتر الآن
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* نصائح للتسوق */}
        <div className="shopping-tips">
          <h2>نصائح للتسوق الذكي</h2>
          <div className="tips-grid">
            <div className="tip-card">
              <span>🔍</span>
              <h3>قارن الأسعار</h3>
              <p>قارن بين العروض المختلفة لتحصل على أفضل سعر</p>
            </div>
            <div className="tip-card">
              <span>⚡</span>
              <h3>اسرع بالشراء</h3>
              <p>العروض المحدودة تنتهي بسرعة، لا تتردد</p>
            </div>
            <div className="tip-card">
              <span>📧</span>
              <h3>اشترك في النشرة</h3>
              <p>كن أول من يعرف عن العروض الجديدة</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Offers;