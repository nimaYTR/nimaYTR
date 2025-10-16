import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="text-center">
      <h1 style={{ fontFamily: 'Vazirmatn, sans-serif' }} className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-teal-300">
        راستی‌آزما
      </h1>
      <p className="mt-3 text-lg text-gray-400">
        اخبار را با هوش مصنوعی و جستجوی لحظه‌ای وب، راستی‌آزمایی کنید
      </p>
    </header>
  );
};

export default Header;