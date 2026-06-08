import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css'

function App() {


  return (
    
       <div className="bg-light min-vh-100">
      
      <nav className="navbar navbar-expand-lg bg-white border-bottom px-4">
        <div className="container-fluid">
          <a className="navbar-brand fw-bold text-success" href="#">
            <i className="bi bi-flower1 me-2"></i>
            Plantify
          </a>

          <div className="navbar-nav mx-auto">
            <a className="nav-link">Trang chủ</a>
            <a className="nav-link">Khám phá</a>
            <a className="nav-link">Gian hàng</a>
            <a className="nav-link">Đồ thị tri thức</a>
            <a className="nav-link active">Blog</a>
          </div>

          <div className="d-flex gap-3 align-items-center">
            <i className="bi bi-sun"></i>
            <button className="btn btn-light">Hỏi AI</button>
            <button className="btn btn-outline-success">
              Đăng nhập
            </button>
            <button className="btn btn-success">
              Đăng ký
            </button>
          </div>
        </div>
      </nav>

      
      <div className="container py-5">


        <div className="row g-4 align-items-start">

          
          <div className="col-lg-6">
            <img
              src="/src/assets/Screenshot 2026-06-09 014810.png"
              alt="Monstera"
              className="img-fluid rounded-4 shadow-sm"
            />
          </div>

          
          <div className="col-lg-6">

            <span className="badge bg-success-subtle text-success mb-3">
              Dễ
            </span>

            <h1 className="display-3 fw-bold">
              Monstera Deliciosa
            </h1>

            <h3 className="text-secondary fst-italic">
              Monstera deliciosa
            </h3>

            <div className="d-flex gap-3 my-4">
              <span className="badge bg-light text-dark p-2">
                Cây Monstera
              </span>

              <span className="badge bg-light text-dark p-2">
                Trầu Bà Lá Xẻ
              </span>
            </div>

            <p className="lead text-secondary">
              Monstera Deliciosa là loại cây cảnh nội thất phổ biến
              với lá xẻ độc đáo. Cây dễ trồng, thích hợp cho người
              mới bắt đầu và có khả năng thanh lọc không khí tốt.
            </p>

            
            <div className="row g-3 mt-3">

              <div className="col-md-6">
                <div className="card border-0 shadow-sm h-100">
                  <div className="card-body d-flex align-items-center">
                    <i className="bi bi-droplet fs-1 text-primary me-3"></i>

                    <div>
                      <small className="text-muted">
                        Tưới nước
                      </small>
                      <h5>7-10 ngày/lần</h5>
                    </div>
                  </div>
                </div>
              </div>

              <div className="col-md-6">
                <div className="card border-0 shadow-sm h-100">
                  <div className="card-body d-flex align-items-center">
                    <i className="bi bi-sun fs-1 text-warning me-3"></i>

                    <div>
                      <small className="text-muted">
                        Ánh sáng
                      </small>
                      <h5>Ánh sáng gián tiếp</h5>
                    </div>
                  </div>
                </div>
              </div>

              <div className="col-md-6">
                <div className="card border-0 shadow-sm h-100">
                  <div className="card-body d-flex align-items-center">
                    <i className="bi bi-thermometer-half fs-1 text-danger me-3"></i>

                    <div>
                      <small className="text-muted">
                        Nhiệt độ
                      </small>
                      <h5>21-25°C</h5>
                    </div>
                  </div>
                </div>
              </div>

              <div className="col-md-6">
                <div className="card border-0 shadow-sm h-100">
                  <div className="card-body d-flex align-items-center">
                    <i className="bi bi-wind fs-1 text-info me-3"></i>

                    <div>
                      <small className="text-muted">
                        Độ ẩm
                      </small>
                      <h5>60-80%</h5>
                    </div>
                  </div>
                </div>
              </div>

            </div>

          </div>
        </div>
      </div>

      
      <button
        className="btn btn-success rounded-circle position-fixed"
        style={{
          width: "70px",
          height: "70px",
          right: "30px",
          bottom: "30px"
        }}
      >
        <i className="bi bi-bug-fill fs-4"></i>
      </button>
    </div>
  
  )
}

export default App
