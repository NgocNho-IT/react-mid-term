import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-success text-white pt-5 pb-4 mt-5">
      {/* CSS gọn nhẹ chỉ để xử lý hover */}
      <style>{`
        .footer-link-custom {
          transition: color 0.2s ease-in-out;
        }
        .footer-link-custom:hover {
          color: #ffc107 !important; /* Đổi sang màu vàng warning khi hover */
        }
      `}</style>

      <div className="container text-center text-md-start">
        <div className="row">
          <div className="col-md-3 col-lg-3 col-xl-3 mx-auto mt-3">
            <h5 className="text-uppercase mb-4 fw-bold text-white">NNIT SHOP</h5>
            <p className="small text-light">
              Chuyên cung cấp các dòng điện thoại thông minh Samsung, Xiaomi, iPhone chính hãng với mức giá cạnh tranh.
            </p>
          </div>

          <div className="col-md-2 col-lg-2 col-xl-2 mx-auto mt-3">
            <h6 className="text-uppercase mb-4 fw-bold text-white">Sản Phẩm</h6>
            {/* Dùng Link và thêm class hover */}
            <p><Link to="/category/iPhone" className="text-light text-decoration-none small footer-link-custom">iPhone</Link></p>
            <p><Link to="/category/Samsung" className="text-light text-decoration-none small footer-link-custom">Samsung Galaxy</Link></p>
            <p><Link to="/category/Xiaomi" className="text-light text-decoration-none small footer-link-custom">Xiaomi Redmi</Link></p>
          </div>

          <div className="col-md-4 col-lg-3 col-xl-3 mx-auto mt-3">
            <h6 className="text-uppercase mb-4 fw-bold text-white">Liên Hệ</h6>
            <p className="small text-light"><i className="bi bi-house-door-fill me-2"></i> K24, Đại học Đông Á, Đà Nẵng</p>
            <p className="small text-light"><i className="bi bi-envelope-fill me-2"></i> nho.it24c@uda.edu.vn</p>
          </div>
        </div>

        <hr className="mb-4 mt-4 border-light" />
        <div className="row align-items-center">
          <div className="col-md-7 col-lg-8 text-md-start">
            <p className="text-light small mb-0">Copyright © 2026 by: <span className="text-warning fw-bold">Đặng Ngọc Nhớ - IT24C</span></p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;