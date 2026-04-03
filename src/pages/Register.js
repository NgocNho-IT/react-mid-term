import React from 'react';
import { Link } from 'react-router-dom';

const Register = () => {
  return (
    <div className="container py-5">
      <style>{`
        .auth-card {
            border-radius: 20px;
            border: none;
            box-shadow: 0 10px 30px rgba(25, 135, 84, 0.1) !important;
        }
        
        .auth-card .form-control {
            border-radius: 10px;
            padding: 12px 15px;
            border: 1px solid #ced4da;
            transition: 0.3s;
        }
        
        .auth-card .form-control:focus {
            border-color: #198754;
            box-shadow: 0 0 0 0.25rem rgba(25, 135, 84, 0.15);
        }

        .btn-auth {
            background: linear-gradient(45deg, #198754, #145a32);
            border: none;
            padding: 12px;
            border-radius: 50px;
            font-weight: bold;
            letter-spacing: 1px;
            transition: 0.3s;
            color: white;
        }
        .btn-auth:hover {
            transform: translateY(-2px);
            box-shadow: 0 5px 15px rgba(25, 135, 84, 0.3);
            background: linear-gradient(45deg, #145a32, #0d3d26);
            color: white;
        }
        
        .login-link { color: #198754; text-decoration: none; font-weight: 600; }
        .login-link:hover { text-decoration: underline; }
      `}</style>

      <div className="row justify-content-center">
        <div className="col-md-6 col-lg-5">
          <div className="card auth-card p-4 p-md-5">
            <div className="text-center mb-4">
              <div className="display-6 fw-bold text-success mb-2">NNIT SHOP</div>
              <h4 className="text-dark fw-bold">Tạo tài khoản mới</h4>
              <p className="text-muted small">Gia nhập cộng đồng công nghệ của Nhớ</p>
            </div>

            <form>
              {/* Lưu ý: Trong React mày cần map các trường form từ state, 
                  dưới đây tao để cấu trúc chuẩn để mày điền field vào */}
              <div className="mb-3">
                <label className="form-label fw-bold text-dark small ms-1">Tên đăng nhập</label>
                <input type="text" className="form-control" />
              </div>

              <div className="mb-3">
                <label className="form-label fw-bold text-dark small ms-1">Email</label>
                <input type="email" className="form-control" />
              </div>

              <div className="mb-3">
                <label className="form-label fw-bold text-dark small ms-1">Mật khẩu</label>
                <input type="password" className="form-control" />
              </div>

              <div className="d-grid gap-2 mt-4">
                <button type="submit" className="btn btn-auth shadow-sm">
                  ĐĂNG KÝ NGAY <i className="bi bi-arrow-right-short"></i>
                </button>
              </div>
            </form>

            <hr className="my-4 text-muted" />

            <div className="text-center">
              <p className="small mb-0">Bạn đã có tài khoản rồi?</p>
              <Link to="/login" className="login-link">Đăng nhập tại đây</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;