import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { products } from '../data/productsData';

const Category = () => {
  // Lấy tên danh mục từ URL (ví dụ: /category/iPhone)
  const { name } = useParams();

  // Lọc sản phẩm theo danh mục
  const filteredProducts = products.filter(
    (product) => product.category.toLowerCase() === name.toLowerCase()
  );

  return (
    <div className="category-page">
      {/* HEADER SECTION */}
      <header className="bg-success py-5">
        <div className="container px-4 px-lg-5 my-5">
          <div className="text-center text-white">
            <h1 className="display-4 fw-bolder">{name}</h1>
            <p className="lead fw-normal text-white-50 mb-0">Danh sách sản phẩm</p>
          </div>
        </div>
      </header>

      {/* PRODUCT LIST SECTION */}
      <section className="py-5">
        <div className="container px-4 px-lg-5 mt-5">
          <div className="row gx-4 gx-lg-5 row-cols-2 row-cols-md-3 row-cols-xl-4 justify-content-center">
            {filteredProducts.length > 0 ? (
              filteredProducts.map((product) => (
                <div className="col mb-5" key={product.id}>
                  <div className="card h-100 shadow-sm border-success border-opacity-25 product-card">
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
              ))
            ) : (
              <div className="text-center w-100">
                <p className="lead">Không có sản phẩm nào trong danh mục này.</p>
                <Link to="/" className="btn btn-success">Quay lại trang chủ</Link>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Category;