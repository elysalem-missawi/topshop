// src/pages/Home.js
import React, { useMemo } from 'react';
import { productsData } from '../data/productsData';
import { useCart } from '../context/CartContext';
import './Home.css';

// دالة بسيطة للإشعارات
const showToast = (message) => {
  const toast = document.createElement('div');
  toast.className = 'toast-notification';
  toast.innerText = message;
  document.body.appendChild(toast);
  setTimeout(() => {
    toast.remove();
  }, 2000);
};

const Home = ({ onNavigate, onViewProduct }) => {
  const { addToCart } = useCart();

  // استخدام useMemo لفرز المنتجات مرة واحدة فقط
  const featuredProducts = useMemo(() => {
    if (!productsData || productsData.length === 0) return [];
    return [...productsData].sort((a, b) => b.price - a.price).slice(0, 3);
  }, []);

  const specialOffers = useMemo(() => {
    if (!productsData || productsData.length === 0) return [];
    return [...productsData].sort((a, b) => a.price - b.price).slice(0, 3);
  }, []);

  const handleQuickAdd = (product) => {
    addToCart(product);
    showToast('✅ تم إضافة المنتج إلى السلة!');
  };

  const handleViewDetails = (product) => {
    if (onViewProduct && typeof onViewProduct === 'function') {
      onViewProduct(product);
    } else {
      console.error('onViewProduct is not a function');
      // بديل إذا كانت الدالة غير متوفرة
      onNavigate('product-details');
    }
  };

  return (
    <div className="home-view">
      {/* قسم البطل الرئيسي */}
      <section className="hero-section">
        <div className="hero-content">
          <h1>مرحباً بك في <span className="brand-name">TopShop</span></h1>
          <p>اكتشف أحدث المنتجات التقنية بأفضل الأسعار وجودة لا تضاهى</p>
          <div className="hero-buttons">
            <button
              className="primary-btn"
              onClick={() => onNavigate('products')}
            >
              تسوق الآن
            </button>
            <button
              className="secondary-btn"
              onClick={() => onNavigate('products')}
            >
              تصفح المنتجات
            </button>
          </div>
        </div>
        <div className="hero-image">
          <div className="floating-products">
            <div className="floating-item">
              <span className="product-emoji">📱</span>
              <p>هواتف ذكية</p>
            </div>
            <div className="floating-item">
              <span className="product-emoji">💻</span>
              <p>لابتوبات</p>
            </div>
            <div className="floating-item">
              <span className="product-emoji">🎧</span>
              <p>سماعات</p>
            </div>
          </div>
        </div>
      </section>

      {/* قسم المميزات */}
      <section className="features-section">
        <div className="container">
          <h2>لماذا تختار <span className="brand-name">TopShop</span>؟</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">🚚</div>
              <h3>شحن سريع</h3>
              <p>توصيل خلال 24-48 ساعة لجميع أنحاء المملكة</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🔒</div>
              <h3>دفع آمن</h3>
              <p>أنظمة دفع مشفرة وآمنة لحماية معلوماتك</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🔄</div>
              <h3>إرجاع مجاني</h3>
              <p>إرجاع المنتجات خلال 14 يوماً بدون أي رسوم</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🎯</div>
              <h3>جودة مضمونة</h3>
              <p>جميع المنتجات أصلية وضمان لمدة عام</p>
            </div>
          </div>
        </div>
      </section>

      {/* قسم المنتجات المميزة */}
      <section className="featured-products-section">
        <div className="container">
          <div className="section-header">
            <h2>منتجاتنا المميزة</h2>
            <p>اكتشف أفضل منتجاتنا المختارة بعناية</p>
          </div>
          {featuredProducts.length > 0 ? (
            <div className="products-grid">
              {featuredProducts.map(product => (
                <div key={product.id} className="product-card">
                  <img src={product.image} alt={product.name} />
                  <div className="product-info">
                    <h3>{product.name}</h3>
                    <p className="price">{product.price} ريال</p>
                    <p className="category">{product.category}</p>
                  </div>
                  <div className="product-actions">
                    <button
                      className="view-btn"
                      onClick={() => handleViewDetails(product)}
                    >
                      التفاصيل
                    </button>
                    <button
                      className="add-btn"
                      onClick={() => handleQuickAdd(product)}
                    >
                      أضف إلى السلة
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="no-products">لا توجد منتجات مميزة لعرضها حاليًا.</p>
          )}
          <div className="section-footer">
            <button
              className="view-all-btn"
              onClick={() => onNavigate('products')}
            >
              عرض جميع المنتجات
            </button>
          </div>
        </div>
      </section>

      {/* قسم العروض الخاصة */}
      <section className="offers-section">
        <div className="container">
          <div className="section-header">
            <h2>عروض خاصة</h2>
            <p>استفد من أفضل العروض والخصومات</p>
          </div>
          {specialOffers.length > 0 ? (
            <div className="offers-grid">
              {specialOffers.map(product => (
                <div key={product.id} className="offer-card">
                  <div className="offer-badge">عرض خاص</div>
                  <img src={product.image} alt={product.name} />
                  <div className="offer-content">
                    <h3>{product.name}</h3>
                    <div className="price-container">
                      <span className="original-price">{product.price * 1.2} ريال</span>
                      <span className="sale-price">{product.price} ريال</span>
                    </div>
                    <button
                      className="offer-btn"
                      onClick={() => handleQuickAdd(product)}
                    >
                      أضف إلى السلة
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="no-products">لا توجد عروض خاصة حاليًا.</p>
          )}
        </div>
      </section>

      {/* قسم الإحصائيات */}
      <section className="stats-section">
        <div className="container">
          <div className="stats-grid">
            <div className="stat-item">
              <h3>+5000</h3>
              <p>عميل راضي</p>
            </div>
            <div className="stat-item">
              <h3>+1000</h3>
              <p>منتج متوفر</p>
            </div>
            <div className="stat-item">
              <h3>+3</h3>
              <p>سنوات من الخبرة</p>
            </div>
            <div className="stat-item">
              <h3>24/7</h3>
              <p>دعم فني</p>
            </div>
          </div>
        </div>
      </section>

      {/* قسم النشرة البريدية */}
      <section className="newsletter-section">
        <div className="container">
          <div className="newsletter-content">
            <h2>اشترك في نشرتنا البريدية</h2>
            <p>كن أول من يعرف عن العروض الجديدة والمنتجات الحصرية</p>
            <div className="newsletter-form">
              <input
                type="email"
                placeholder="بريدك الإلكتروني"
                className="newsletter-input"
              />
              <button className="newsletter-btn">اشتراك</button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;