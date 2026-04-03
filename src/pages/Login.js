import React from 'react';
import { Link } from 'react-router-dom';

const Login = () => {
  return (
    <section className="login-section">
      {/* CSS GIỮ NGUYÊN TỪ BẢN DJANGO CỦA MÀY */}
      <style>{`
        .login-section {
            background-color: #f8f9fa;
            min-height: 80vh;
            display: flex;
            align-items: center;
        }

        .login-card {
            border-radius: 20px;
            border: none;
            box-shadow: 0 15px 35px rgba(25, 135, 84, 0.1) !important;
            overflow: hidden;
        }

        .login-header {
            background: linear-gradient(135deg, #198754 0%, #145a32 100%);
            padding: 40px 20px;
            color: white;
        }

        .form-control {
            border-radius: 12px;
            padding: 12px 18px;
            border: 1px solid #dee2e6;
            transition: 0.3s;
        }

        .form-control:focus {
            border-color: #198754;
            box-shadow: 0 0 0 0.25rem rgba(25, 135, 84, 0.15);
        }

        .btn-login {
            background-color: #198754;
            border: none;
            padding: 12px;
            border-radius: 50px;
            font-weight: bold;
            text-transform: uppercase;
            letter-spacing: 1px;
            transition: 0.3s;
            color: white;
        }

        .btn-login:hover {
            background-color: #145a32;
            transform: translateY(-2px);
            box-shadow: 0 5px 15px rgba(25, 135, 84, 0.3);
            color: white;
        }

        .register-link {
            color: #198754;
            text-decoration: none;
            font-weight: 600;
        }

        .register-link:hover {
            text-decoration: underline;
        }
      `}</style>

      <div className="container">
        <div className="row justify-content-center">
          <div className="col-md-5">
            <div className="card login-card">
              <div className="login-header text-center">
                <h2 className="fw-bold mb-0">CHÀO MỪNG</h2>
                <p className="small opacity-75 mb-0 mt-2">Đăng nhập vào NNIT Shop của Nhớ</p>
              </div>

              <div className="card-body p-4 p-md-5 bg-white">
                <form>
                  <div className="mb-4">
                    <label className="form-label small fw-bold text-secondary">Tên đăng nhập</label>
                    <div className="input-group">
                      <span className="input-group-text bg-light border-end-0 text-success">
                        <i className="bi bi-person-fill"></i>
                      </span>
                      <input 
                        type="text" 
                        className="form-control border-start-0" 
                        name="username" 
                        placeholder="Nhập username..." 
                        required 
                      />
                    </div>
                  </div>

                  <div className="mb-4">
                    <label className="form-label small fw-bold text-secondary">Mật khẩu</label>
                    <div className="input-group">
                      <span className="input-group-text bg-light border-end-0 text-success">
                        <i className="bi bi-lock-fill"></i>
                      </span>
                      <input 
                        type="password" 
                        className="form-control border-start-0" 
                        name="password" 
                        placeholder="Nhập mật khẩu..." 
                        required 
                      />
                    </div>
                  </div>

                  <div className="d-grid gap-2">
                    <button type="submit" className="btn btn-login text-white shadow-sm">
                      Đăng nhập ngay
                    </button>
                  </div>
                </form>

                <div className="text-center mt-4">
                  <p className="small text-muted mb-1">Chưa có tài khoản?</p>
                  <Link to="/register" className="register-link small">Tạo tài khoản mới tại đây</Link>
                </div>
              </div>
            </div>

            <div className="text-center mt-4">
              <Link to="/" className="text-secondary text-decoration-none small">
                <i className="bi bi-arrow-left"></i> Quay lại trang chủ
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Login;