// src/components/Header.js
import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import './Header.css';

const Header = ({ currentView, onNavigate, onSelectCategory }) => {
  const { cartCount } = useCart();
  const [searchTerm, setSearchTerm] = useState('');
  const [showMobileMenu, setShowMobileMenu] = useState(false);

  const categories = [
    { id: 'electronics', name: 'الإلكترونيات', icon: '📱' },
    { id: 'fashion', name: 'الموضة', icon: '👕' },
    { id: 'home', name: 'المنزل', icon: '🏠' },
    { id: 'sports', name: 'الرياضة', icon: '⚽' },
    { id: 'beauty', name: 'الجمال', icon: '💄' },
    { id: 'toys', name: 'الألعاب', icon: '🎮' }
  ];

  const handleSearch = (e) => {
    e.preventDefault();
    onNavigate('products');
    // سيتم تطبيق البحث في صفحة المنتجات
  };

  return (
    <>
      {/* الشريط العلوي */}
      <div className="top-bar">
        <div className="container">
          <div className="top-bar-content">
            <div className="top-bar-left">
              <span>📦 توصيل مجاني للطلبات فوق 200 ريال</span>
              <span>↩ إرجاع مجاني خلال 30 يوم</span>
            </div>
            <div className="top-bar-right">
              <span>📍 تتبع الطلب</span>
              <span>📞 920000000</span>
              <span>🌐 English</span>
            </div>
          </div>
        </div>
      </div>

      {/* الهيدر الرئيسي */}
      <header className="main-header">
        <div className="container">
          <div className="header-content">
            {/* الشعار */}
            <div className="logo" onClick={() => onNavigate('home')}>
              <span className="logo-icon">🛍️</span>
              <span className="logo-text">TopShop</span>
            </div>

            {/* شريط البحث */}
            <form className="search-bar" onSubmit={handleSearch}>
              <input
                type="text"
                placeholder="ابحث عن أي منتج..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="search-input"
              />
              <button type="submit" className="search-btn">
                🔍
              </button>
            </form>

            {/* أيقونات المستخدم */}
            <div className="header-icons">
              <button className="icon-btn" onClick={() => onNavigate('account')}>
                👤
                <span>حسابي</span>
              </button>
              <button className="icon-btn" onClick={() => onNavigate('wishlist')}>
                ❤️
                <span>المفضلة</span>
              </button>
              <button 
                className="icon-btn cart-btn" 
                onClick={() => onNavigate('cart')}
              >
                🛒
                <span>السلة</span>
                {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
              </button>
            </div>

            {/* زر القائمة للموبايل */}
            <button 
              className="mobile-menu-btn"
              onClick={() => setShowMobileMenu(!showMobileMenu)}
            >
              ☰
            </button>
          </div>
        </div>

        {/* شريط التنقل */}
        <nav className="main-nav">
          <div className="container">
            <ul className="nav-links">
              <li>
                <button 
                  className={currentView === 'home' ? 'active' : ''}
                  onClick={() => onNavigate('home')}
                >
                  الرئيسية
                </button>
              </li>
              <li className="dropdown">
                <button>التصنيفات ▼</button>
                <div className="dropdown-content">
                  {categories.map(category => (
                    <button
                      key={category.id}
                      onClick={() => {
                        onSelectCategory(category.id);
                        onNavigate('products');
                      }}
                    >
                      {category.icon} {category.name}
                    </button>
                  ))}
                </div>
              </li>
              <li>
                <button 
                  className={currentView === 'offers' ? 'active' : ''}
                  onClick={() => onNavigate('offers')}
                >
                  العروض
                </button>
              </li>
              <li>
                <button 
                  className={currentView === 'brands' ? 'active' : ''}
                  onClick={() => onNavigate('brands')}
                >
                  الماركات
                </button>
              </li>
              <li><button>الجديد</button></li>
              <li><button>الأكثر مبيعاً</button></li>
            </ul>
          </div>
        </nav>
      </header>

      {/* القائمة الجانبية للموبايل */}
      {showMobileMenu && (
        <div className="mobile-menu">
          <div className="mobile-menu-content">
            <button 
              className="close-menu"
              onClick={() => setShowMobileMenu(false)}
            >
              ✕
            </button>
            <div className="mobile-search">
              <input
                type="text"
                placeholder="ابحث في TopShop..."
                className="search-input"
              />
            </div>
            <nav className="mobile-nav">
              <button onClick={() => { onNavigate('home'); setShowMobileMenu(false); }}>
                الرئيسية
              </button>
              <button onClick={() => { onNavigate('products'); setShowMobileMenu(false); }}>
                جميع المنتجات
              </button>
              <button onClick={() => { onNavigate('offers'); setShowMobileMenu(false); }}>
                العروض
              </button>
              <button onClick={() => { onNavigate('brands'); setShowMobileMenu(false); }}>
                الماركات
              </button>
              <button onClick={() => { onNavigate('cart'); setShowMobileMenu(false); }}>
                سلة التسوق
              </button>
            </nav>
          </div>
        </div>
      )}
    </>
  );
};

export default Header;