import React from 'react';

const Footer = () => {
    return (
        <footer id="contact" className="footer">
            <div className="section-container">
                <div className="footer-content">
                    <div className="footer-info">
                        <h2>Let's create something <span className="text-accent">together.</span></h2>
                        <p className="lead">Currently accepting new projects and collaborations.</p>
                        <a href="mailto:hello@marateare.com" className="btn btn-primary email-btn">hello@marateare.com</a>
                    </div>

                    <div className="footer-bottom">
                        <div className="logo">Mara Teare</div>
                        <div className="social-links">
                            {/* Replace # with actual links when available */}
                            <a href="#">Instagram</a>
                            <a href="#">LinkedIn</a>
                            <a href="#">IMDb</a>
                        </div>
                    </div>
                </div>
            </div>
            <style jsx>{`
        .footer {
          background-color: var(--bg-secondary);
          border-top: 1px solid rgba(255, 255, 255, 0.05);
          margin-top: 4rem;
        }
        .footer-content {
          display: flex;
          flex-direction: column;
          gap: 6rem;
        }
        .footer-info {
          max-width: 600px;
        }
        .footer-info h2 {
          font-size: clamp(2rem, 5vw, 3.5rem);
          margin-bottom: 1rem;
        }
        .lead {
          font-size: 1.2rem;
          color: var(--text-secondary);
          margin-bottom: 2.5rem;
        }
        .email-btn {
          font-size: 1.1rem;
          padding: 1rem 2rem;
        }
        .footer-bottom {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding-top: 2rem;
          border-top: 1px solid rgba(255, 255, 255, 0.1);
        }
        .logo {
          font-family: var(--font-heading);
          font-weight: 800;
          font-size: 1.25rem;
          letter-spacing: 1px;
        }
        .social-links {
          display: flex;
          gap: 2rem;
        }
        .social-links a {
          font-size: 0.95rem;
          color: var(--text-secondary);
        }
        .social-links a:hover {
          color: var(--text-primary);
        }
        @media (max-width: 768px) {
          .footer-bottom {
            flex-direction: column;
            gap: 1.5rem;
            align-items: flex-start;
          }
        }
      `}</style>
        </footer>
    );
};

export default Footer;
