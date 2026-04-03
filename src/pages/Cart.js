import React, { useContext } from 'react';
import { CartContext } from '../context/CartContext';
import { Link } from 'react-router-dom';

const Cart = () => {
  const { cartItems, updateQuantity, removeFromCart } = useContext(CartContext);

  // Tính tổng tiền an toàn (phòng trường hợp price hoặc quantity bị undefined)
  const total = cartItems.reduce((sum, item) => sum + ((item.price || 0) * (item.quantity || 0)), 0);

  if (cartItems.length === 0) return (
    <div className="container py-5 text-center" style={{ minHeight: '60vh' }}>
      <i className="bi bi-cart-x text-muted" style={{ fontSize: '5rem', opacity: 0.3 }}></i>
      <h3 className="text-success fw-bold mt-3">Giỏ hàng trống rồi bạn ơi!</h3>
      <p className="text-muted">Hãy chọn cho mình những sản phẩm ưng ý nhất nhé.</p>
      <Link to="/" className="btn btn-success px-4 py-2 mt-2 fw-bold shadow-sm">MUA NGAY</Link>
    </div>
  );

  return (
    <div className="container py-5">
      <h2 className="fw-bold mb-4 text-success border-bottom pb-2">
        <i className="bi bi-cart3 me-2"></i>Giỏ hàng của bạn
      </h2>
      
      <div className="row g-4">
        {/* DANH SÁCH SẢN PHẨM (8 COL) */}
        <div className="col-lg-8">
          {cartItems.map(item => (
            <div className="card mb-3 shadow-sm border-0 border-start border-success border-4" key={`${item.id}-${item.variantId}`}>
              <div className="card-body d-flex align-items-center flex-wrap flex-md-nowrap">
                
                {/* ẢNH & THÔNG TIN */}
                <div className="d-flex align-items-center flex-grow-1">
                  <div className="bg-light rounded p-2" style={{ width: '80px', height: '80px' }}>
                    <img src={item.image} alt={item.name} style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
                  </div>
                  <div className="ms-3">
                    <h6 className="mb-1 fw-bold text-dark">{item.name}</h6>
                    <small className="text-muted d-block mb-1 text-uppercase">Cấu hình: {item.capacity}</small>
                    <span className="text-danger fw-bold">{item.price?.toLocaleString()} ₫</span>
                  </div>
                </div>

                {/* BỘ TĂNG GIẢM & XÓA */}
                <div className="d-flex align-items-center mt-3 mt-md-0 ms-md-auto">
                  {/* Cụm nút +/- */}
                  <div className="d-flex align-items-center border border-dark rounded bg-white overflow-hidden shadow-sm">
                    <button 
                      className="btn btn-sm btn-light border-0 px-3 fw-bold" 
                      style={{ fontSize: '1.1rem', transition: '0.2s' }}
                      onClick={() => updateQuantity(item.id, item.variantId, -1)}
                    >-</button>
                    
                    <span className="px-3 fw-bold border-start border-end border-dark bg-white" style={{ minWidth: '45px', textAlign: 'center' }}>
                      {item.quantity}
                    </span>
                    
                    <button 
                      className="btn btn-sm btn-light border-0 px-3 fw-bold" 
                      style={{ fontSize: '1.1rem', transition: '0.2s' }}
                      onClick={() => updateQuantity(item.id, item.variantId, 1)}
                    >+</button>
                  </div>

                  {/* Nút Xóa */}
                  <button 
                    className="btn btn-danger ms-3 px-3 py-1 fw-bold shadow-sm d-flex align-items-center"
                    style={{ borderRadius: '5px', height: '38px' }}
                    onClick={() => { if(window.confirm('Bạn muốn bỏ sản phẩm này khỏi giỏ hàng?')) removeFromCart(item.id, item.variantId) }}
                  >
                    <i className="bi bi-trash3-fill me-1"></i> XÓA
                  </button>
                </div>

              </div>
            </div>
          ))}
        </div>

        {/* PHẦN TỔNG TIỀN (4 COL) */}
        <div className="col-lg-4">
          <div className="card shadow-sm border-0 p-4 sticky-top" style={{ top: '100px', borderTop: '4px solid #198754 !important' }}>
            <h5 className="fw-bold mb-4 text-success border-bottom pb-2 text-uppercase">Tóm tắt đơn hàng</h5>
            
            <div className="d-flex justify-content-between mb-3">
              <span className="text-muted">Số loại sản phẩm:</span>
              <span className="fw-bold">{cartItems.length}</span>
            </div>
            
            <div className="d-flex justify-content-between mb-4 align-items-center">
              <span className="fw-bold fs-5">Tổng cộng:</span>
              <div className="text-end">
                <span className="text-danger fw-bold fs-4 d-block">{total.toLocaleString()} ₫</span>
                <small className="text-muted">(Đã bao gồm VAT)</small>
              </div>
            </div>

            <Link to="/checkout" className="btn btn-success w-100 py-3 fw-bold shadow rounded-pill text-uppercase btn-checkout">
              Đặt hàng ngay <i className="bi bi-arrow-right ms-2"></i>
            </Link>
            
            <Link to="/" className="btn btn-link w-100 mt-3 text-success text-decoration-none small fw-bold">
              <i className="bi bi-chevron-left"></i> Tiếp tục mua sắm
            </Link>
          </div>
        </div>
      </div>

      <style>{`
        .btn-checkout {
          transition: 0.3s;
          letter-spacing: 1px;
        }
        .btn-checkout:hover {
          transform: translateY(-3px);
          box-shadow: 0 5px 15px rgba(25, 135, 84, 0.4) !important;
          background-color: #145a32 !important;
        }
        .btn-light:hover { background-color: #e2e6ea !important; }
        .sticky-top { z-index: 1020; }
      `}</style>
    </div>
  );
};

export default Cart;