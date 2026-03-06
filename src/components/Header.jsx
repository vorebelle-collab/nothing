import React from 'react';

const Header = () => {
    return (
        <header className="header glass-panel">
            <div className="header-content">
                <div className="logo">
                    Mara <span className="text-accent">Teare</span>
                </div>
                <nav className="nav-links">
                    <a href="#about">About</a>
                    <a href="#portfolio">Portfolio</a>
                    <a href="#contact" className="btn btn-outline">Contact</a>
                </nav>
            </div>
            <style jsx>{`
        .header {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          z-index: 1000;
          padding: 1rem 2rem;
          border-radius: 0;
          border-left: none;
          border-right: none;
          border-top: none;
        }
        .header-content {
          max-width: 1200px;
          margin: 0 auto;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .logo {
          font-family: var(--font-heading);
          font-size: 1.5rem;
          font-weight: 800;
          letter-spacing: 1px;
        }
        .nav-links {
          display: flex;
          gap: 2rem;
          align-items: center;
        }
        .nav-links a {
          font-weight: 500;
          font-size: 0.95rem;
        }
        @media (max-width: 768px) {
          .nav-links {
            display: none; /* Basic mobile hide for now */
          }
        }
      `}</style>
        </header>
    );
};

export default Header;
