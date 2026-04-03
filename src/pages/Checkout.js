import React, { useContext, useState } from 'react';
import { CartContext } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';

const Checkout = () => {
  const { cartItems, clearCart } = useContext(CartContext);
  const navigate = useNavigate();
  const total = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Chúc mừng! Đơn hàng của bạn đã được tiếp nhận.");
    clearCart();
    navigate('/');
  };

  return (
    <div className="container py-5">
      <div className="row">
        <div className="col-md-7">
          <h4 className="mb-4">Thông tin giao hàng</h4>
          <form onSubmit={handleSubmit} className="card p-4 shadow-sm border-0">
            <input type="text" className="form-control mb-3" placeholder="Họ và tên" required />
            <input type="tel" className="form-control mb-3" placeholder="Số điện thoại" required />
            <textarea className="form-control mb-3" placeholder="Địa chỉ nhận hàng" rows="3" required></textarea>
            <button type="submit" className="btn btn-success w-100 fw-bold">XÁC NHẬN ĐẶT HÀNG</button>
          </form>
        </div>
        <div className="col-md-5">
          <h4 className="mb-4">Tóm tắt đơn hàng</h4>
          <div className="card p-3 shadow-sm border-0">
            {cartItems.map(item => (
              <div key={item.variantId} className="d-flex justify-content-between mb-2">
                <span>{item.quantity}x {item.name}</span>
                <small>{(item.price * item.quantity).toLocaleString()} ₫</small>
              </div>
            ))}
            <hr />
            <h5 className="text-danger fw-bold text-end">Tổng: {total.toLocaleString()} ₫</h5>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;