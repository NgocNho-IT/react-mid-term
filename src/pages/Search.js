import React, { useState, useEffect } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { products } from '../data/productsData';

const Search = () => {
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [query, setQuery] = useState('');
  const location = useLocation();

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const q = params.get('q') || '';
    setQuery(q);

    if (q.trim()) {
      const results = products.filter(p => 
        p.name.toLowerCase().includes(q.toLowerCase()) || 
        (p.description && p.description.toLowerCase().includes(q.toLowerCase()))
      );
      setFilteredProducts(results);
    } else {
      setFilteredProducts([]);
    }
  }, [location.search]);

  return (
    <div className="search-page">
      {/* Header xanh đậm để làm điểm nhấn */}
      <header className="bg-success py-4 shadow-sm">
        <div className="container text-center text-white">
          <h2 className="fw-bolder">Kết quả tìm kiếm</h2>
          {query ? (
            <p className="lead mb-0">
              Tìm thấy <strong>{filteredProducts.length}</strong> sản phẩm cho: "<strong>{query}</strong>"
            </p>
          ) : (
            <p className="lead mb-0">Bạn chưa nhập từ khóa tìm kiếm.</p>
          )}
        </div>
      </header>

      {/* Danh sách sản phẩm */}
      <section className="py-5" style={{ minHeight: '60vh' }}>
        <div className="container">
          {filteredProducts.length > 0 ? (
            <div className="row row-cols-2 row-cols-md-3 row-cols-xl-4 g-4 justify-content-center">
              {filteredProducts.map(product => (
                <div className="col" key={product.id}>
                  {/* Card với viền xanh nhẹ (border-success) và shadow nhẹ */}
                  <div className="card h-100 shadow-sm border border-success product-card bg-white" 
                       style={{ transition: '0.3s' }}>
                    
                    {product.isSale && (
                      <div className="badge bg-danger position-absolute" style={{ top: '0.5rem', right: '0.5rem', zIndex: 1 }}>
                        Sale
                      </div>
                    )}
                    
                    <Link to={`/product/${product.id}`} className="p-3 text-center">
                      <img 
                        className="card-img-top" 
                        src={product.image} 
                        alt={product.name} 
                        style={{ height: '180px', objectFit: 'contain' }} 
                      />
                    </Link>

                    <div className="card-body p-3 d-flex flex-column text-center">
                      <h6 className="fw-bold mb-2">
                        <Link to={`/product/${product.id}`} className="text-dark text-decoration-none hover-green">
                          {product.name}
                        </Link>
                      </h6>
                      
                      <div className="text-danger fw-bold fs-5 mb-3">
                        {product.price?.toLocaleString()} ₫
                      </div>

                      {/* Nút Xem chi tiết kiểu viền xanh (Outline) nhẹ nhàng */}
                      <div className="mt-auto">
                        <Link 
                          to={`/product/${product.id}`} 
                          className="btn btn-outline-success w-100 fw-bold rounded-3"
                          style={{ borderWidth: '1px' }}
                        >
                          Xem chi tiết
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-5 bg-white rounded-4 shadow-sm">
              <i className="bi bi-search text-muted" style={{ fontSize: '3rem' }}></i>
              <h4 className="mt-3 text-muted">Không tìm thấy sản phẩm nào phù hợp!</h4>
              <Link to="/" className="btn btn-success mt-3 px-4 rounded-pill">Quay lại trang chủ</Link>
            </div>
          )}
        </div>
      </section>

      {/* CSS Inline để xử lý các hiệu ứng hover nhẹ */}
      <style>{`
        .product-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 8px 15px rgba(25, 135, 84, 0.1) !important;
        }
        .btn-outline-success:hover {
          color: #fff;
          background-color: #198754;
        }
        .hover-green:hover {
          color: #198754 !important;
        }
      `}</style>
    </div>
  );
};

export default Search;