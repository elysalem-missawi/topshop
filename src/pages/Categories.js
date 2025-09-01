// src/pages/Categories.js
import React from 'react';

const Categories = ({ onNavigate, onSelectCategory }) => {
  return (
    <div className="categories-page">
      <h2>التصنيفات</h2>
      <p>هذه صفحة التصنيفات - سيتم تطويرها لاحقاً</p>
      <button onClick={() => onNavigate('home')}>العودة للرئيسية</button>
    </div>
  );
};

export default Categories;