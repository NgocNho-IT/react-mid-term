import React from 'react';

const About = () => {
  return (
    <div className="about-page">
      {/* HEADER SECTION */}
      <header className="bg-success py-5 shadow-sm">
        <div className="container px-4 px-lg-5 my-5">
          <div className="text-center text-white">
            <h1 className="display-4 fw-bolder">Về chúng tôi</h1>
            <p className="lead fw-normal text-white-50 mb-0">
              Hệ thống cửa hàng trực tuyến NNIT Shop
            </p>
          </div>
        </div>
      </header>

      {/* CONTENT SECTION */}
      <div className="container mt-5 mb-5">
        <div className="row justify-content-center">
          <div className="col-md-8">
            <div className="card border-0 shadow-sm p-4 border-top border-4 border-success">
              <h3 className="fw-bold text-success mb-3">
                <i className="bi bi-shop me-2"></i>NNIT Shop là gì?
              </h3>
              <p className="text-justify" style={{ lineHeight: '1.8' }}>
                <strong>NNIT Shop</strong> là dự án website thương mại điện tử được xây dựng trên nền tảng <strong>React.js</strong>. 
                Đây là nơi trưng bày và kinh doanh các sản phẩm công nghệ với giao diện trực quan, giúp người dùng dễ dàng tìm kiếm, xem chi tiết và quản lý giỏ hàng của mình một cách tiện lợi nhất.
              </p>

              <hr className="my-4 text-success" />

              <h3 className="fw-bold text-success mb-3">
                <i className="bi bi-person-workspace me-2"></i>Người phát triển
              </h3>
              <p className="text-justify" style={{ lineHeight: '1.8' }}>
                Dự án được thực hiện bởi <strong>Đặng Ngọc Nhớ</strong>. 
              </p>
              <p className="text-justify" style={{ lineHeight: '1.8' }}>
                Hiện đang là sinh viên ngành Công nghệ Thông tin, Khóa K24 (Lớp IT24C) tại trường Đại học Đông Á (UDA). 
                Với niềm đam mê trong lĩnh vực lập trình, Nhớ xây dựng NNIT Shop như một sản phẩm tâm huyết để ứng dụng các kiến thức đã học vào một hệ thống thực tế.
              </p>

              <div className="alert alert-success mt-4 text-center shadow-sm" role="alert">
                <i className="bi bi-heart-fill fw-bold me-2 text-danger"></i> 
                Cảm ơn bạn đã ghé thăm và ủng hộ dự án của Nhớ!
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;