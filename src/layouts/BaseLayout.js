import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const BaseLayout = () => {
  return (
    <div className="base-layout">
      {/* Navbar sẽ xuất hiện ở mọi trang */}
      <Navbar />

      {/* Phần main này thay thế cho {% block content %} */}
      <main style={{ minHeight: '70vh' }}>
        <div className="container mt-4">
           <Outlet /> 
        </div>
      </main>

      {/* Footer sẽ xuất hiện ở mọi trang */}
      <Footer />
    </div>
  );
};

export default BaseLayout;