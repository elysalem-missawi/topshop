// src/context/CartContext.js
import React, { createContext, useContext, useState, useEffect } from 'react';

// إنشاء Context
const CartContext = createContext();

// مكون Provider لإدارة سلة التسوق
export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);

  // عند التحميل، جلب سلة التسوق من localStorage إذا موجودة
  useEffect(() => {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
      setCart(JSON.parse(savedCart));
    }
  }, []);

  // عند تغيير السلة، حفظها في localStorage
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  // إضافة منتج إلى السلة
  const addToCart = (product) => {
    const existingItem = cart.find(item => item.id === product.id);
    
    if (existingItem) {
      setCart(cart.map(item =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ));
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  // إزالة منتج من السلة
  const removeFromCart = (productId) => {
    setCart(cart.filter(item => item.id !== productId));
  };

  // تحديث كمية المنتج
  const updateQuantity = (productId, newQuantity) => {
    if (newQuantity < 1) {
      removeFromCart(productId);
      return;
    }
    
    setCart(cart.map(item =>
      item.id === productId
        ? { ...item, quantity: newQuantity }
        : item
    ));
  };

  // تفريغ السلة
  const clearCart = () => {
    setCart([]);
  };

  // حساب المجموع الكلي
  const getTotalPrice = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  // حساب عدد العناصر في السلة
  const getCartCount = () => {
    return cart.reduce((total, item) => total + item.quantity, 0);
  };

  // القيم التي ستكون متاحة للمكونات الأخرى
  const value = {
    cart,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    getTotalPrice,
    cartCount: getCartCount()
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
};

// Hook مخصص لاستخدام Context
export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};

// تصدير Context نفسه إذا لزم الأمر
export default CartContext;