import React from 'react';

const Hero = () => {
    return (
        <section className="hero">
            <div className="hero-content">
                <h1 className="animate-fade-in hero-title">
                    Bringing stories <br />to <span className="text-accent">life.</span>
                </h1>
                <p className="animate-fade-in hero-subtitle" style={{ animationDelay: '0.2s' }}>
                    Actor • Director • Writer • Dramaturge
                </p>
                <div className="hero-actions animate-fade-in" style={{ animationDelay: '0.4s' }}>
                    <a href="#portfolio" className="btn btn-primary">View Portfolio</a>
                    <a href="#about" className="btn btn-outline">Learn More</a>
                </div>
            </div>
            <style jsx>{`
        .hero {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 6rem 2rem;
          position: relative;
          background: radial-gradient(circle at center, rgba(212, 163, 115, 0.05) 0%, transparent 60%);
        }
        .hero-content {
          text-align: center;
          max-width: 800px;
        }
        .hero-title {
          font-size: clamp(3rem, 6vw, 5rem);
          margin-bottom: 1.5rem;
          line-height: 1.1;
        }
        .hero-subtitle {
          font-size: 1.25rem;
          color: var(--text-secondary);
          margin-bottom: 2.5rem;
          letter-spacing: 2px;
          text-transform: uppercase;
        }
        .hero-actions {
          display: flex;
          gap: 1rem;
          justify-content: center;
        }
        @media (max-width: 768px) {
          .hero-actions {
            flex-direction: column;
          }
        }
      `}</style>
        </section>
    );
};

export default Hero;
