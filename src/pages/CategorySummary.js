import React from 'react';
import { Link } from 'react-router-dom';

const CategorySummary = () => {
  // Danh sách các thương hiệu (Nhớ có thể lấy từ productsData hoặc tạo mảng riêng)
  const categories = ['iPhone', 'Samsung', 'Xiaomi'];

  // Hàm hỗ trợ lấy logo dựa trên tên thương hiệu
  const renderLogo = (category) => {
    const name = category.toLowerCase();
    if (name === 'iphone') {
      return <img src="https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg" className="logo-img" alt="Apple" style={{ width: '80px', height: '80px', objectFit: 'contain' }} />;
    } else if (name === 'samsung') {
      return <img src="https://upload.wikimedia.org/wikipedia/commons/f/f7/Samsung_Galaxy_logo.svg" className="logo-img" alt="Samsung" style={{ width: '80px', height: '80px', objectFit: 'contain' }} />;
    } else if (name === 'xiaomi') {
      return <img src="https://upload.wikimedia.org/wikipedia/commons/a/ae/Xiaomi_logo_%282021-%29.svg" className="logo-img" alt="Xiaomi" style={{ width: '80px', height: '80px', objectFit: 'contain' }} />;
    }
    return <i className="bi bi-phone text-success" style={{ fontSize: '3.5rem' }}></i>;
  };

  return (
    <div className="category-summary">
      {/* HEADER SECTION */}
      <header className="bg-success py-5 shadow-sm">
        <div className="container px-4 px-lg-5 my-5 text-center text-white">
          <h1 className="display-4 fw-bolder">THƯƠNG HIỆU ĐIỆN THOẠI</h1>
          <p className="lead fw-normal text-white-50 mb-0">Lựa chọn dòng sản phẩm từ các hãng công nghệ hàng đầu</p>
        </div>
      </header>

      {/* CATEGORY GRID */}
      <div className="container mt-5 mb-5" style={{ minHeight: '450px' }}>
        <div className="row row-cols-1 row-cols-md-3 g-4 justify-content-center">
          {categories.map((cat, index) => (
            <div className="col" key={index}>
              <Link to={`/category/${cat}`} className="text-decoration-none">
                <div className="card h-100 text-center border-success border-opacity-25 shadow-sm py-5 cat-card">
                  <div className="card-body d-flex flex-column align-items-center justify-content-center">
                    
                    {/* Render logo dựa trên tên hãng */}
                    <div className="logo-wrapper mb-3">
                      {renderLogo(cat)}
                    </div>

                    <h3 className="card-title text-dark mt-3 fw-bolder text-uppercase">{cat}</h3>
                    <div className="badge bg-success bg-opacity-10 text-success rounded-pill px-3 py-2 mt-2">
                      Khám phá ngay <i className="bi bi-arrow-right-short"></i>
                    </div>
                  </div>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CategorySummary;