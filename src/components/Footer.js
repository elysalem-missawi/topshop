// src/components/Footer.js
import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* قسم معلومات المتجر */}
        <div className="footer-section">
          <h3>متجر التقنية الإلكتروني</h3>
          <p>نوفر لكم أفضل المنتجات التقنية بأعلى جودة وأسعار تنافسية مع خدمة عملاء مميزة على مدار الساعة.</p>
          <div className="social-links">
            <a href="#" aria-label="فيسبوك">
              <span>📘</span>
            </a>
            <a href="#" aria-label="تويتر">
              <span>🐦</span>
            </a>
            <a href="#" aria-label="إنستغرام">
              <span>📸</span>
            </a>
            <a href="#" aria-label="يوتيوب">
              <span>📺</span>
            </a>
          </div>
        </div>

        {/* قسم روابط سريعة */}
        <div className="footer-section">
          <h4>روابط سريعة</h4>
          <ul>
            <li><a href="#about">عن المتجر</a></li>
            <li><a href="#products">المنتجات</a></li>
            <li><a href="#offers">العروض</a></li>
            <li><a href="#new">الجديد</a></li>
            <li><a href="#contact">اتصل بنا</a></li>
          </ul>
        </div>

        {/* قسم الفئات */}
        <div className="footer-section">
          <h4>الفئات</h4>
          <ul>
            <li><a href="#electronics">الإلكترونيات</a></li>
            <li><a href="#computers">أجهزة الكمبيوتر</a></li>
            <li><a href="#accessories">الإكسسوارات</a></li>
            <li><a href="#books">الكتب</a></li>
            <li><a href="#tools">الأدوات</a></li>
          </ul>
        </div>

        {/* قسم معلومات الاتصال */}
        <div className="footer-section">
          <h4>معلومات الاتصال</h4>
          <div className="contact-info">
            <div className="contact-item">
              <span>📍</span>
              <span>المملكة العربية السعودية، الرياض</span>
            </div>
            <div className="contact-item">
              <span>📞</span>
              <span>+966 12 345 6789</span>
            </div>
            <div className="contact-item">
              <span>✉️</span>
              <span>info@tech-store.com</span>
            </div>
            <div className="contact-item">
              <span>🕒</span>
              <span>٢٤/٧</span>
            </div>
          </div>
        </div>

        {/* قسم النشرة البريدية */}
        <div className="footer-section">
          <h4>اشترك في النشرة البريدية</h4>
          <p>اشترك لتصلك آخر العروض والتخفيضات</p>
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

      {/* حقوق النشر */}
      <div className="footer-bottom">
        <div className="footer-bottom-content">
          <p>&copy; 2024 متجر التقنية الإلكتروني. جميع الحقوق محفوظة.</p>
          <div className="payment-methods">
            <span>💳</span>
            <span>💳</span>
            <span>💳</span>
            <span>💳</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;