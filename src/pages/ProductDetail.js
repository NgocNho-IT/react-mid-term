import React, { useState, useEffect, useContext } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { products } from '../data/productsData'; 
import { CartContext } from '../context/CartContext';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useContext(CartContext);

  // Tìm sản phẩm dựa trên ID từ URL
  const product = products.find(p => p.id === parseInt(id));
  
  // State quản lý lựa chọn của người dùng
  const [selectedVariant, setSelectedVariant] = useState(null);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (product) {
      // Mặc định chọn variant đầu tiên của sản phẩm đó
      setSelectedVariant(product.variants[0]);
    }
    // Cuộn lên đầu trang khi ID thay đổi (khi bấm vào sản phẩm gợi ý)
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [id, product]);

  if (!product) {
    return (
      <div className="container py-5 text-center">
        <h2 className="text-muted">Sản phẩm không tồn tại!</h2>
        <Link to="/" className="btn btn-green mt-3">Quay về trang chủ</Link>
      </div>
    );
  }

  const handleAddToCart = () => {
    // Giả lập logic kiểm tra đăng nhập
    const isLoggedIn = true; 
    if (!isLoggedIn) {
      alert("Vui lòng đăng nhập để mua hàng!");
      navigate('/login');
      return;
    }
    addToCart(product, selectedVariant, quantity);
    alert(`Đã thêm ${quantity} ${product.name} (${selectedVariant.capacity}) vào giỏ hàng!`);
  };

  return (
    <div className="container mt-4 mb-5">
      <div className="row">
        {/* BÊN TRÁI: ẢNH SẢN PHẨM */}
        <div className="col-md-5 mb-4">
          <div className="card border-green shadow-sm text-center p-4 rounded-4 bg-white">
            <img 
              src={product.image} 
              className="img-fluid" 
              alt={product.name} 
              style={{ maxHeight: '400px', objectFit: 'contain' }} 
            />
          </div>
        </div>

        {/* BÊN PHẢI: THÔNG TIN CHI TIẾT */}
        <div className="col-md-7">
          <nav aria-label="breadcrumb">
            <ol className="breadcrumb">
              <li className="breadcrumb-item"><Link to="/" className="text-success text-decoration-none">Trang chủ</Link></li>
              <li className="breadcrumb-item active">{product.category}</li>
            </ol>
          </nav>

          <h2 className="text-dark fw-bold">{product.name}</h2>
          
          {/* HIỂN THỊ GIÁ THEO VARIANT ĐANG CHỌN */}
          <div className="price-block mb-4 mt-3">
            {selectedVariant?.is_sale ? (
              <>
                <span className="price-main">{selectedVariant.salePrice?.toLocaleString()} ₫</span>
                <span className="price-old ms-3">{selectedVariant.price?.toLocaleString()} ₫</span>
                <span className="badge bg-danger ms-2">Giảm giá</span>
              </>
            ) : (
              <span className="price-main">{selectedVariant?.price?.toLocaleString()} ₫</span>
            )}
          </div>

          {/* CHỌN CẤU HÌNH */}
          <div className="mb-4">
            <label className="fw-bold mb-2 text-secondary">Chọn cấu hình (Dung lượng):</label><br />
            <div className="d-flex flex-wrap gap-2">
              {product.variants.map((variant) => (
                <div 
                  key={variant.id}
                  className={`variant-option ${selectedVariant?.id === variant.id ? 'active' : ''}`}
                  onClick={() => setSelectedVariant(variant)}
                >
                  {variant.capacity} - {variant.network}
                </div>
              ))}
            </div>
          </div>

          {/* CHỌN SỐ LƯỢNG */}
          <div className="row align-items-center mb-4">
            <div className="col-auto">
              <label className="fw-bold text-secondary">Số lượng:</label>
            </div>
            <div className="col-auto">
              <div className="input-group border-green" style={{ width: '130px' }}>
                <button className="btn btn-outline-secondary" onClick={() => setQuantity(Math.max(1, quantity - 1))}>-</button>
                <input type="text" className="form-control text-center border-0" value={quantity} readOnly />
                <button className="btn btn-outline-secondary" onClick={() => setQuantity(quantity + 1)}>+</button>
              </div>
            </div>
          </div>

          <div className="d-grid gap-2 d-md-flex mt-4">
            <button 
              className="btn btn-green btn-lg px-5 fw-bold shadow-sm rounded-pill"
              onClick={handleAddToCart}
            >
              <i className="bi bi-cart-plus me-2"></i> THÊM VÀO GIỎ HÀNG
            </button>
            <button className="btn btn-outline-success btn-lg px-5 fw-bold rounded-pill">
              MUA NGAY
            </button>
          </div>
        </div>
      </div>

      {/* SECTION: GỢI Ý CÙNG HÃNG (DỰA TRÊN CATEGORY) */}
      <div className="row mt-5">
        <div className="col-12">
          <h3 className="fw-bold text-success mb-4 border-bottom pb-2">
            <i className="bi bi-stars me-2"></i>SẢN PHẨM {product.category.toUpperCase()} TƯƠNG TỰ
          </h3>
          <div className="row row-cols-2 row-cols-md-4 g-4">
            {products
              .filter(p => p.category === product.category && p.id !== product.id)
              .slice(0, 4)
              .map(related => (
                <div className="col" key={related.id}>
                  <div className="card h-100 related-card shadow-sm border-0 rounded-3 overflow-hidden">
                    <Link to={`/product/${related.id}`} className="text-decoration-none">
                      <div className="p-3 bg-white text-center">
                        <img src={related.image} className="card-img-top" alt={related.name} style={{ height: '140px', objectFit: 'contain' }} />
                      </div>
                      <div className="card-body text-center p-2">
                        <h6 className="text-dark fw-bold text-truncate mb-1 small">{related.name}</h6>
                        <p className="text-danger small fw-bold mb-0">{related.price.toLocaleString()} ₫</p>
                      </div>
                    </Link>
                  </div>
                </div>
              ))}
          </div>
        </div>
      </div>

      {/* SECTION: THÔNG SỐ & MÔ TẢ */}
      <div className="row mt-5">
        <div className="col-md-7 mb-4">
          <div className="card border-0 shadow-sm h-100 rounded-4 overflow-hidden">
            <div className="card-header bg-green fw-bold py-3 text-uppercase">
              <i className="bi bi-info-circle me-2"></i>Đặc điểm nổi bật
            </div>
            <div className="card-body p-4 text-justify" style={{ lineHeight: '1.8' }}>
              {product.description}
            </div>
          </div>
        </div>
        <div className="col-md-5 mb-4">
          <div className="card border-0 shadow-sm h-100 rounded-4 overflow-hidden">
            <div className="card-header bg-green fw-bold py-3 text-uppercase">
              <i className="bi bi-gear me-2"></i>Thông số kỹ thuật
            </div>
            <div className="card-body p-0">
              <table className="table table-striped mb-0 tech-table">
                <tbody>
                  <tr><th>Màn hình:</th><td>{product.screen}</td></tr>
                  <tr><th>Hệ điều hành:</th><td>{product.os}</td></tr>
                  <tr><th>Vi xử lý (CPU):</th><td>{product.cpu}</td></tr>
                  <tr><th>Dung lượng Pin:</th><td>{product.battery}</td></tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .bg-green { background-color: #198754 !important; color: white; }
        .border-green { border-color: #198754 !important; }
        .btn-green { background-color: #198754; color: white; border: none; transition: 0.3s; }
        .btn-green:hover { background-color: #146c43; color: white; }
        .price-block { background-color: #f0fdf4; border-radius: 16px; padding: 20px; border: 1px dashed #198754; }
        .price-main { font-size: 2.2rem; font-weight: 800; color: #d63031; }
        .price-old { text-decoration: line-through; color: #b2bec3; font-size: 1.2rem; }
        .variant-option { 
          border: 1px solid #dfe6e9; border-radius: 10px; padding: 12px 20px; 
          cursor: pointer; transition: 0.2s; font-weight: 600; background: white;
        }
        .variant-option:hover { border-color: #198754; color: #198754; }
        .variant-option.active { border-color: #198754; background-color: #198754; color: white; box-shadow: 0 4px 10px rgba(25, 135, 84, 0.2); }
        .tech-table th { width: 40%; background-color: #f8f9fa; padding: 15px; color: #636e72; }
        .tech-table td { padding: 15px; font-weight: 500; }
        .related-card:hover { transform: translateY(-8px); box-shadow: 0 12px 24px rgba(0,0,0,0.1) !important; transition: 0.3s ease; }
      `}</style>
    </div>
  );
};

export default ProductDetail;