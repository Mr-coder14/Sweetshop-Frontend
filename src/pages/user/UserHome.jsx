import React from 'react';
import { useNavigate } from 'react-router-dom';
const UserHome = () => {
  const navigate=useNavigate();
  const handleStartShopping = () => {
    // Navigation logic here
    navigate('/user/dashboard');
  };

  return (
    <div className="user-home">
      {/* Navbar */}
      <nav className="navbar">
        <div className="navbar-container">
          <div className="navbar-brand">
            <a href="#">🍬 Sweet Shop</a>
          </div>
          <div className="navbar-links">
            <a href="#" className="active">Home</a>
            <a href="#">About</a>
            <a href="#">Contact</a>
            <button className="logout-btn">Logout</button>
          </div>
        </div>
      </nav>
      
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <div className="hero-text">
            <h1 className="hero-title">
              Sweet Shop!
            </h1>
            <p className="hero-description">
              Buy delicious sweets online. Browse, search, and purchase
              your favorite sweets easily.
            </p>
            <div className="hero-buttons">
              <button 
                className="btn btn-primary" 
                onClick={handleStartShopping}
              >
                <span>Start Shopping</span>
                <span className="btn-icon">→</span>
              </button>
            </div>
          </div>
          <div className="hero-image">
            <div className="floating-card card-1">🍰</div>
            <div className="floating-card card-2">🍭</div>
            <div className="floating-card card-3">🧁</div>
            <div className="floating-card card-4">🍪</div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <h2 className="section-title">Why Choose Us</h2>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">🎂</div>
            <h3>Fresh Daily</h3>
            <p>All our sweets are made fresh every day with premium ingredients</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🚚</div>
            <h3>Fast Delivery</h3>
            <p>Quick and reliable delivery to your doorstep within hours</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">⭐</div>
            <h3>Quality Assured</h3>
            <p>100% satisfaction guarantee on all our products</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">💳</div>
            <h3>Secure Payment</h3>
            <p>Safe and secure payment options for your convenience</p>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="categories-section">
        <h2 className="section-title">Popular Categories</h2>
        <div className="categories-grid">
          <div className="category-card">
            <div className="category-overlay"></div>
            <span className="category-emoji">🍰</span>
            <h3>Cakes</h3>
          </div>
          <div className="category-card">
            <div className="category-overlay"></div>
            <span className="category-emoji">🍪</span>
            <h3>Cookies</h3>
          </div>
          <div className="category-card">
            <div className="category-overlay"></div>
            <span className="category-emoji">🍭</span>
            <h3>Candies</h3>
          </div>
          <div className="category-card">
            <div className="category-overlay"></div>
            <span className="category-emoji">🧁</span>
            <h3>Cupcakes</h3>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section">
        <div className="stats-grid">
          <div className="stat-card">
            <h3 className="stat-number">500+</h3>
            <p className="stat-label">Products</p>
          </div>
          <div className="stat-card">
            <h3 className="stat-number">10k+</h3>
            <p className="stat-label">Happy Customers</p>
          </div>
          <div className="stat-card">
            <h3 className="stat-number">50+</h3>
            <p className="stat-label">Varieties</p>
          </div>
          <div className="stat-card">
            <h3 className="stat-number">4.9★</h3>
            <p className="stat-label">Rating</p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="cta-content">
          <h2>Ready to Satisfy Your Sweet Tooth?</h2>
          <p>Join thousands of happy customers enjoying our delicious treats</p>
          <button 
            className="btn btn-large" 
            onClick={handleStartShopping}
          >
            <span>Order Now</span>
            <span className="btn-icon">→</span>
          </button>
        </div>
      </section>

      <style jsx>{`
        /* Base Styles */
        .user-home {
          min-height: 100vh;
          background: linear-gradient(135deg, #f5f3ff 0%, #fdf4ff 100%);
        }

        /* Navbar */
        .navbar {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
          position: sticky;
          top: 0;
          z-index: 1000;
          width: 100%;
        }

        .navbar-container {
          max-width: 1200px;
          margin: 0 auto;
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 16px 24px;
        }

        .navbar-brand a {
          color: white;
          text-decoration: none;
          font-size: 24px;
          font-weight: bold;
          display: flex;
          align-items: center;
          gap: 8px;
          transition: transform 0.3s ease;
        }

        .navbar-brand a:hover {
          transform: scale(1.05);
        }

        .navbar-links {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .navbar-links a {
          color: white;
          text-decoration: none;
          padding: 10px 20px;
          border-radius: 8px;
          font-weight: 500;
          transition: all 0.3s ease;
          position: relative;
        }

        .navbar-links a:hover {
          background: rgba(255, 255, 255, 0.2);
          transform: translateY(-2px);
        }

        .navbar-links a.active {
          background: rgba(255, 255, 255, 0.25);
          box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
        }

        .navbar-links a.active::after {
          content: '';
          position: absolute;
          bottom: 5px;
          left: 50%;
          transform: translateX(-50%);
          width: 30px;
          height: 3px;
          background: white;
          border-radius: 2px;
        }

        .logout-btn {
          background: rgba(255, 255, 255, 0.2);
          color: white;
          border: 2px solid white;
          padding: 10px 20px;
          border-radius: 8px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          margin-left: 8px;
        }

        .logout-btn:hover {
          background: white;
          color: #667eea;
          transform: translateY(-2px);
          box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
        }

        /* Hero Section */
        .hero-section {
          position: relative;
          overflow: hidden;
          padding: 80px 24px;
          background: linear-gradient(135deg, rgba(102, 126, 234, 0.05) 0%, rgba(118, 75, 162, 0.05) 100%);
        }

        .hero-content {
          max-width: 1200px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 60px;
          align-items: center;
        }

        .hero-title {
          font-size: 64px;
          font-weight: 800;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          margin-bottom: 24px;
          line-height: 1.2;
        }

        .hero-description {
          font-size: 20px;
          color: #4b5563;
          margin-bottom: 32px;
          line-height: 1.6;
        }

        .hero-buttons {
          display: flex;
          gap: 16px;
        }

        .btn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 16px 32px;
          border-radius: 12px;
          font-size: 16px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          border: none;
        }

        .btn-primary {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          box-shadow: 0 10px 25px rgba(102, 126, 234, 0.3);
        }

        .btn-primary:hover {
          transform: translateY(-2px);
          box-shadow: 0 15px 35px rgba(102, 126, 234, 0.4);
        }

        .btn-icon {
          font-size: 20px;
        }

        /* Floating Cards */
        .hero-image {
          position: relative;
          height: 400px;
        }

        .floating-card {
          position: absolute;
          font-size: 64px;
          animation: float 3s ease-in-out infinite;
          filter: drop-shadow(0 10px 20px rgba(0, 0, 0, 0.1));
        }

        .card-1 {
          top: 0;
          left: 25%;
          animation-delay: 0s;
        }

        .card-2 {
          top: 25%;
          right: 25%;
          animation-delay: 0.5s;
        }

        .card-3 {
          bottom: 25%;
          left: 33%;
          animation-delay: 1s;
        }

        .card-4 {
          bottom: 0;
          right: 33%;
          animation-delay: 1.5s;
        }

        @keyframes float {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-20px);
          }
        }

        /* Features Section */
        .features-section {
          padding: 80px 24px;
          background: white;
        }

        .section-title {
          text-align: center;
          font-size: 48px;
          font-weight: 700;
          margin-bottom: 60px;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .features-grid {
          max-width: 1200px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 32px;
        }

        .feature-card {
          background: linear-gradient(135deg, rgba(102, 126, 234, 0.05) 0%, rgba(118, 75, 162, 0.05) 100%);
          padding: 32px;
          border-radius: 16px;
          text-align: center;
          transition: all 0.3s ease;
          border: 1px solid rgba(102, 126, 234, 0.1);
        }

        .feature-card:hover {
          transform: translateY(-10px) scale(1.02);
          box-shadow: 0 20px 40px rgba(102, 126, 234, 0.15);
        }

        .feature-icon {
          font-size: 56px;
          margin-bottom: 16px;
        }

        .feature-card h3 {
          font-size: 24px;
          font-weight: 700;
          color: #1f2937;
          margin-bottom: 12px;
        }

        .feature-card p {
          color: #6b7280;
          line-height: 1.6;
        }

        /* Categories Section */
        .categories-section {
          padding: 80px 24px;
          background: linear-gradient(135deg, rgba(102, 126, 234, 0.05) 0%, rgba(118, 75, 162, 0.05) 100%);
        }

        .categories-grid {
          max-width: 1200px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 24px;
        }

        .category-card {
          position: relative;
          background: white;
          height: 200px;
          border-radius: 16px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          overflow: hidden;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
          transition: all 0.3s ease;
        }

        .category-card:hover {
          transform: translateY(-10px) scale(1.05);
          box-shadow: 0 20px 40px rgba(102, 126, 234, 0.2);
        }

        .category-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          opacity: 0;
          transition: opacity 0.3s ease;
        }

        .category-card:hover .category-overlay {
          opacity: 0.9;
        }

        .category-emoji {
          font-size: 64px;
          margin-bottom: 16px;
          transition: transform 0.3s ease;
          position: relative;
          z-index: 10;
        }

        .category-card:hover .category-emoji {
          transform: scale(1.1);
        }

        .category-card h3 {
          font-size: 28px;
          font-weight: 700;
          color: #1f2937;
          transition: color 0.3s ease;
          position: relative;
          z-index: 10;
        }

        .category-card:hover h3 {
          color: white;
        }

        /* Stats Section */
        .stats-section {
          padding: 80px 24px;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        }

        .stats-grid {
          max-width: 1200px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 48px;
        }

        .stat-card {
          text-align: center;
        }

        .stat-number {
          font-size: 56px;
          font-weight: 800;
          color: white;
          margin-bottom: 8px;
        }

        .stat-label {
          font-size: 20px;
          color: rgba(255, 255, 255, 0.9);
        }

        /* CTA Section */
        .cta-section {
          padding: 80px 24px;
          background: white;
        }

        .cta-content {
          max-width: 800px;
          margin: 0 auto;
          text-align: center;
        }

        .cta-content h2 {
          font-size: 48px;
          font-weight: 700;
          margin-bottom: 16px;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .cta-content p {
          font-size: 20px;
          color: #4b5563;
          margin-bottom: 32px;
        }

        .btn-large {
          padding: 20px 48px;
          font-size: 20px;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          box-shadow: 0 10px 25px rgba(102, 126, 234, 0.3);
          display: inline-flex;
          align-items: center;
          gap: 12px;
        }

        .btn-large:hover {
          transform: translateY(-3px);
          box-shadow: 0 15px 40px rgba(102, 126, 234, 0.4);
        }

        /* Responsive Design */
        @media (max-width: 968px) {
          .hero-content {
            grid-template-columns: 1fr;
            text-align: center;
          }
          
          .hero-buttons {
            justify-content: center;
          }
          
          .features-grid,
          .categories-grid,
          .stats-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 768px) {
          .navbar-container {
            flex-direction: column;
            gap: 16px;
            padding: 12px 16px;
          }

          .navbar-brand {
            width: 100%;
            text-align: center;
          }

          .navbar-links {
            flex-wrap: wrap;
            justify-content: center;
            width: 100%;
            gap: 8px;
          }

          .navbar-links a {
            padding: 8px 16px;
            font-size: 14px;
          }

          .logout-btn {
            width: 100%;
            margin-left: 0;
            margin-top: 8px;
          }
        }

        @media (max-width: 640px) {
          .hero-title {
            font-size: 40px;
          }
          
          .section-title {
            font-size: 32px;
          }
          
          .features-grid,
          .categories-grid,
          .stats-grid {
            grid-template-columns: 1fr;
          }
          
          .hero-image {
            height: 300px;
          }
          
          .floating-card {
            font-size: 48px;
          }

          .navbar-brand a {
            font-size: 20px;
          }

          .navbar-links {
            flex-direction: column;
            width: 100%;
          }

          .navbar-links a {
            width: 100%;
            text-align: center;
          }
        }
      `}</style>
    </div>
  );
};

export default UserHome;