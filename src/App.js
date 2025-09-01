// src/App.js
import React, { useState } from 'react';
import { CartProvider } from './context/CartContext';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Products from './pages/Products';
import ProductDetails from './pages/ProductDetails';
import Cart from './pages/Cart';
import Categories from './pages/Categories';
import Offers from './pages/Offers';
import Brands from './pages/Brands';
import './App.css';

function App() {
  const [currentView, setCurrentView] = useState('home');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState('all');

  const handleViewProduct = (product) => {
    setSelectedProduct(product);
    setCurrentView('product-details');
  };

  const renderView = () => {
    switch (currentView) {
      case 'home':
        return <Home 
          onNavigate={setCurrentView} 
          onViewProduct={handleViewProduct} // تم الإصلاح هنا
        />;
      case 'products':
        return <Products 
          onViewProduct={handleViewProduct}
          onNavigate={setCurrentView}
          selectedCategory={selectedCategory}
        />;
      case 'product-details':
        return <ProductDetails 
          product={selectedProduct}
          onNavigate={setCurrentView}
        />;
      case 'cart':
        return <Cart onNavigate={setCurrentView} />;
      case 'categories':
        return <Categories 
          onNavigate={setCurrentView}
          onSelectCategory={setSelectedCategory}
        />;
      case 'offers':
        return <Offers 
          onViewProduct={handleViewProduct}
          onNavigate={setCurrentView}
        />;
      case 'brands':
        return <Brands 
          onViewProduct={handleViewProduct}
          onNavigate={setCurrentView}
        />;
      default:
        return <Home 
          onNavigate={setCurrentView} 
          onViewProduct={handleViewProduct} // تم الإصلاح هنا
        />;
    }
  };

  return (
    <CartProvider>
      <div className="App">
        <Header 
          currentView={currentView} 
          onNavigate={setCurrentView}
          onSelectCategory={setSelectedCategory}
        />
        <main className="main-content">
          {renderView()}
        </main>
        <Footer onNavigate={setCurrentView} />
      </div>
    </CartProvider>
  );
}

export default App;