import React, { useState, useEffect, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { products } from '../data/productsData';
import { CartContext } from '../context/CartContext';

const Navbar = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const navigate = useNavigate();
  
  const { cartItems } = useContext(CartContext);
  // Đếm số lượng loại sản phẩm trong giỏ (không cộng dồn số lượng từng món)
  const totalItems = cartItems.length; 

  // Giả lập user (Mày có thể thay bằng context auth sau này)
  const user = { isAuthenticated: false, username: "Nhớ" };

  useEffect(() => {
    if (searchTerm.trim().length > 0) {
      const filtered = products.filter(p => 
        p.name.toLowerCase().includes(searchTerm.toLowerCase())
      ).slice(0, 5);
      setSuggestions(filtered);
    } else {
      setSuggestions([]);
    }
  }, [searchTerm]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      navigate(`/search?q=${searchTerm}`);
      setSuggestions([]);
    }
  };

  return (
    <>
      <style>{`
        .navbar { backdrop-filter: blur(10px); background-color: rgba(255, 255, 255, 0.95) !important; border-bottom: 2px solid #198754; z-index: 1030; }
        .search-container { position: relative; width: 320px; }
        .search-group { border-radius: 50px; border: 1px solid #198754; background: #fff; display: flex; align-items: center; height: 38px; overflow: hidden; }
        .search-input-clean { border: none !important; box-shadow: none !important; padding-left: 15px; flex: 1; }
        .search-btn-clean { background: #198754 !important; color: white !important; border: none !important; height: 100%; padding: 0 15px; display: flex; align-items: center; justify-content: center; }
        .suggestion-box { position: absolute; top: 45px; left: 0; right: 0; background: white; z-index: 1050; border-radius: 12px; border: 1px solid #ddd; box-shadow: 0 8px 25px rgba(0,0,0,0.15); }
        .suggestion-item { padding: 10px 15px; cursor: pointer; display: flex; align-items: center; transition: 0.2s; }
        .suggestion-item:hover { background: #f1f8f5; }
        .suggestion-item img { width: 35px; height: 35px; object-fit: contain; margin-right: 12px; }
        .nav-link { font-weight: 600 !important; color: #333 !important; }
        .nav-link:hover { color: #198754 !important; }
        .user-avatar-circle { width: 32px; height: 32px; background: linear-gradient(45deg, #198754, #145a32); color: white; display: inline-flex; align-items: center; justify-content: center; border-radius: 50%; font-size: 0.8rem; font-weight: bold; margin-right: 8px; }
      `}</style>

      <nav className="navbar navbar-expand-lg navbar-light sticky-top shadow-sm">
        <div className="container px-4">
          <Link className="navbar-brand fw-bold text-success fs-3" to="/">NNIT Shop</Link>
          
          <button className="navbar-toggler border-0" type="button" data-bs-toggle="collapse" data-bs-target="#navContent">
            <span className="bi bi-list fs-1 text-success"></span>
          </button>

          <div className="collapse navbar-collapse" id="navContent">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0 ms-lg-4 text-uppercase" style={{fontSize: '0.9rem'}}>
              <li className="nav-item">
                <Link className="nav-link" to="/">Trang chủ</Link>
              </li>
              
              {/* TRANG GIỚI THIỆU - ĐÃ FIX KHÔNG CÒN GIẤU NỮA */}
              <li className="nav-item">
                <Link className="nav-link" to="/about">Giới thiệu</Link>
              </li>

              <li className="nav-item dropdown">
                <a className="nav-link dropdown-toggle" href="#" data-bs-toggle="dropdown">Danh mục</a>
                <ul className="dropdown-menu shadow border-0">
                  <li><Link className="dropdown-item fw-bold text-success" to="/categories">Tất cả danh mục</Link></li>
                  <li><hr className="dropdown-divider" /></li>
                  <li><Link className="dropdown-item" to="/category/iPhone">iPhone</Link></li>
                  <li><Link className="dropdown-item" to="/category/Samsung">Samsung</Link></li>
                  <li><Link className="dropdown-item" to="/category/Xiaomi">Xiaomi</Link></li>
                </ul>
              </li>
            </ul>

            {/* THANH TÌM KIẾM */}
            <div className="search-container mx-auto my-2 my-lg-0">
              <form className="search-group" onSubmit={handleSearchSubmit}>
                <input 
                  className="form-control form-control-sm search-input-clean" 
                  type="search" 
                  placeholder="Bạn tìm gì nào..." 
                  value={searchTerm} 
                  onChange={(e) => setSearchTerm(e.target.value)} 
                />
                <button className="search-btn-clean" type="submit">
                  <i className="bi bi-search"></i>
                </button>
              </form>
              
              {suggestions.length > 0 && (
                <div className="suggestion-box">
                  {suggestions.map(p => (
                    <div 
                      key={p.id} 
                      className="suggestion-item" 
                      onClick={() => { navigate(`/product/${p.id}`); setSearchTerm(''); }}
                    >
                      <img src={p.image} alt={p.name} />
                      <div className="small fw-bold text-dark">{p.name}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* NHÓM NÚT TÀI KHOẢN & GIỎ HÀNG */}
            <ul className="navbar-nav ms-auto align-items-center">
              <li className="nav-item">
                <Link className="nav-link text-capitalize" to="/login">Đăng nhập</Link>
              </li>
              <li className="nav-item ms-lg-2">
                <Link className="btn btn-success btn-sm rounded-pill px-4 fw-bold shadow-sm" to="/register">Đăng ký</Link>
              </li>
              <li className="nav-item ms-lg-3">
                <Link to="/cart" className="btn btn-outline-success border-2 rounded-pill px-3 fw-bold position-relative">
                  <i className="bi-cart-fill"></i>
                  {totalItems > 0 && (
                    <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger shadow-sm">
                      {totalItems}
                    </span>
                  )}
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;