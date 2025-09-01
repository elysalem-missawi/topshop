// src/pages/Cart.js
import React from 'react';
import { useCart } from '../context/CartContext';
import './Cart.css';

const Cart = ({ onNavigate }) => {
  const { cart, removeFromCart, updateQuantity, getTotalPrice, clearCart } = useCart();

  const handleQuantityChange = (productId, newQuantity) => {
    if (newQuantity < 1) {
      removeFromCart(productId);
    } else {
      updateQuantity(productId, newQuantity);
    }
  };

  const proceedToCheckout = () => {
    if (cart.length === 0) {
      alert('سلة التسوق فارغة!');
      return;
    }
    alert('سيتم تنفيذ عملية الدفع قريباً...');
    // هنا سيتم إضافة عملية الدفع الفعلية
  };

  if (cart.length === 0) {
    return (
      <div className="cart-page">
        <div className="empty-cart">
          <div className="empty-cart-icon">🛒</div>
          <h2>سلة التسوق فارغة</h2>
          <p>لم تقم بإضافة أي منتجات إلى سلة التسوق بعد</p>
          <button 
            className="continue-shopping-btn"
            onClick={() => onNavigate('products')}
          >
            ابدأ التسوق الآن
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <div className="cart-header">
        <h2>سلة التسوق</h2>
        <button 
          className="continue-shopping-btn"
          onClick={() => onNavigate('products')}
        >
          ← متابعة التسوق
        </button>
      </div>

      <div className="cart-content">
        <div className="cart-items">
          {cart.map(item => (
            <div key={item.id} className="cart-item">
              <div className="item-image">
                <img src={item.image} alt={item.name} />
              </div>
              
              <div className="item-details">
                <h3 className="item-name">{item.name}</h3>
                <p className="item-category">{item.category}</p>
                <p className="item-price">{item.price} ريال</p>
              </div>

              <div className="quantity-controls">
                <button 
                  className="quantity-btn"
                  onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                >
                  -
                </button>
                <span className="quantity-number">{item.quantity}</span>
                <button 
                  className="quantity-btn"
                  onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                >
                  +
                </button>
              </div>

              <div className="item-total">
                <p className="total-price">{item.price * item.quantity} ريال</p>
              </div>

              <button 
                className="remove-btn"
                onClick={() => removeFromCart(item.id)}
                aria-label="إزالة المنتج"
              >
                🗑️
              </button>
            </div>
          ))}
        </div>

        <div className="cart-summary">
          <div className="summary-card">
            <h3>ملخص الطلب</h3>
            
            <div className="summary-row">
              <span>عدد المنتجات:</span>
              <span>{cart.reduce((total, item) => total + item.quantity, 0)}</span>
            </div>
            
            <div className="summary-row">
              <span>المجموع الجزئي:</span>
              <span>{getTotalPrice()} ريال</span>
            </div>
            
            <div className="summary-row">
              <span>التوصيل:</span>
              <span className="free-shipping">مجاني</span>
            </div>
            
            <div className="summary-row total">
              <span>المجموع الكلي:</span>
              <span className="final-price">{getTotalPrice()} ريال</span>
            </div>

            <div className="discount-section">
              <input 
                type="text" 
                placeholder="كود الخصم" 
                className="discount-input"
              />
              <button className="apply-discount-btn">تطبيق</button>
            </div>

            <button 
              className="checkout-btn"
              onClick={proceedToCheckout}
            >
              إتمام الشراء
            </button>

            <button 
              className="clear-cart-btn"
              onClick={clearCart}
            >
              تفريغ السلة
            </button>
          </div>

          <div className="security-features">
            <div className="security-item">
              <span>🔒</span>
              <p>دفع آمن ومشفر</p>
            </div>
            <div className="security-item">
              <span>↩️</span>
              <p>إرجاع مجاني خلال 14 يوم</p>
            </div>
            <div className="security-item">
              <span>📞</span>
              <p>دعم فني 24/7</p>
            </div>
          </div>
        </div>
      </div>

      <div className="recommended-products">
        <h3>منتجات قد تعجبك</h3>
        <div className="recommended-grid">
          {/* يمكن إضافة منتجات مقترحة هنا */}
          <div className="recommended-item">
            <span>📱</span>
            <p>إكسسوارات هواتف</p>
          </div>
          <div className="recommended-item">
            <span>🎧</span>
            <p>سماعات</p>
          </div>
          <div className="recommended-item">
            <span>⌨️</span>
            <p>ملحقات كمبيوتر</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;