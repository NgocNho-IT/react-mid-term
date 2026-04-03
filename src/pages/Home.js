import React from 'react';
import { Link } from 'react-router-dom';
// Nhớ kiểm tra đường dẫn file data này nhé
import { products } from '../data/productsData'; 

const Home = () => {
  // Lọc sản phẩm giảm giá cho Carousel
  const saleProducts = products.filter(p => p.isSale).slice(0, 3);

  return (
    <div className="home-page">
      {/* 1. SECTION CAROUSEL */}
      <div id="saleCarousel" className="carousel slide bg-success py-5 shadow-sm" data-bs-ride="carousel">
        <div className="carousel-inner">
          {saleProducts.length > 0 ? (
            saleProducts.map((p, index) => (
              <div key={p.id} className={`carousel-item ${index === 0 ? 'active' : ''}`}>
                <div className="container">
                  <div className="row align-items-center">
                    <div className="col-md-6 text-white text-center text-md-start">
                      <h1 className="display-4 fw-bolder">🔥 CƠ HỘI VÀNG</h1>
                      <h2 className="fw-bold">{p.name}</h2>
                      <p className="lead">Đang giảm giá cực sốc tại NNIT Shop. Số lượng có hạn!</p>
                      
                      <div className="mb-4">
                        <span className="text-white-50 text-decoration-line-through fs-4 me-3">
                          {p.oldPrice?.toLocaleString('vi-VN')} ₫
                        </span>
                        <span className="text-warning fw-bold fs-2">
                          {p.price?.toLocaleString('vi-VN')} ₫
                        </span>
                      </div>
                      
                      {/* CHỈ SỬA KHÚC NÀY: Thêm div bao quanh và style ưu tiên hiển thị cao nhất */}
                      <div style={{ position: 'relative', zIndex: 999 }}>
                        <Link 
                          to={`/product/${p.id}`} 
                          className="btn btn-light btn-lg rounded-pill px-5 fw-bold text-success"
                          style={{ display: 'inline-block', cursor: 'pointer' }}
                        >
                          MUA NGAY
                        </Link>
                      </div>

                    </div>
                    <div className="col-md-6 d-none d-md-block text-center">
                      <img 
                        src={p.image} 
                        className="img-fluid" 
                        style={{ maxHeight: '350px', filter: 'drop-shadow(0 10px 20px rgba(0,0,0,0.2))' }} 
                        alt={p.name} 
                      />
                    </div>
                  </div>
                </div>
              </div>
            ))
          ) : (
            /* Đây là dòng 54 - Đã sửa lỗi Unexpected Token */
            <div className="carousel-item active">
              <div className="container text-center text-white my-5">
                <h1 className="display-4 fw-bolder">Mua sắm phong cách</h1>
                <p className="lead fw-normal text-white-50 mb-0">Khám phá bộ sưu tập sản phẩm mới nhất của chúng tôi</p>
              </div>
            </div>
          )}
        </div>
        
        {saleProducts.length > 1 && (
          <>
            <button className="carousel-control-prev" type="button" data-bs-target="#saleCarousel" data-bs-slide="prev">
              <span className="carousel-control-prev-icon"></span>
            </button>
            <button className="carousel-control-next" type="button" data-bs-target="#saleCarousel" data-bs-slide="next">
              <span className="carousel-control-next-icon"></span>
            </button>
          </>
        )}
      </div>

      {/* 2. SECTION PRODUCT LIST */}
      <section className="py-5">
        <div className="container px-4 px-lg-5 mt-5">
          <div className="row gx-4 gx-lg-5 row-cols-2 row-cols-md-3 row-cols-xl-4 justify-content-center">
            {products.map(product => (
              <div className="col mb-5" key={product.id}>
                <div className="card h-100 shadow-sm border-success border-opacity-25">
                  
                  {product.isSale && (
                    <div 
                      className="badge bg-danger text-white position-absolute" 
                      style={{ top: '0.5rem', right: '0.5rem', padding: '0.5em 0.8em', fontSize: '0.85rem', zIndex: 1 }}
                    >
                      Giảm giá
                    </div>
                  )}

                  <Link to={`/product/${product.id}`}>
                    <img 
                      className="card-img-top p-3" 
                      src={product.image} 
                      alt={product.name} 
                      style={{ objectFit: 'contain', height: '200px', width: '100%' }} 
                    />
                  </Link>
                  
                  <div className="card-body p-4 pt-2">
                    <div className="text-center">
                      <h6 className="fw-bolder mb-3">
                        <Link to={`/product/${product.id}`} className="text-dark text-decoration-none">
                          {product.name}
                        </Link>
                      </h6>
                      
                      <div className="d-flex justify-content-center small text-warning mb-2">
                        <i className="bi bi-star-fill"></i>
                        <i className="bi bi-star-fill"></i>
                        <i className="bi bi-star-fill"></i>
                        <i className="bi bi-star-fill"></i>
                        <i className="bi bi-star-fill"></i>
                      </div>

                      {product.isSale ? (
                        <>
                          <span className="text-muted text-decoration-line-through me-2">
                            {product.oldPrice?.toLocaleString('vi-VN')} ₫
                          </span>
                          <span className="text-danger fw-bold fs-5">
                            {product.price?.toLocaleString('vi-VN')} ₫
                          </span>
                        </>
                      ) : (
                        <span className="text-success fw-bold fs-5">
                          {product.price?.toLocaleString('vi-VN')} ₫
                        </span>
                      )}
                    </div>
                  </div>
                  
                  <div className="card-footer p-4 pt-0 border-top-0 bg-transparent">
                    <div className="text-center">
                      <Link className="btn btn-outline-success mt-auto w-100 fw-bold" to={`/product/${product.id}`}>
                        Xem chi tiết
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div> 
        </div>
      </section>
    </div>
  );
};

export default Home;