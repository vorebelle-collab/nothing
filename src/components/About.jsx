import React from 'react';

const About = () => {
    return (
        <section id="about" className="section-container">
            <div className="about-grid">
                <div className="about-image glass-panel">
                    {/* Placeholder for an artistic headshot */}
                    <div className="image-placeholder"></div>
                </div>
                <div className="about-text">
                    <h2>About <span className="text-accent">Mara</span></h2>
                    <p className="lead">
                        Based in Edmonton, Alberta, with a creative footprint across Canada.
                    </p>
                    <p>
                        Mara Teare (they/them) is a versatile theatre practitioner dedicated to the craft of storytelling. With extensive experience traversing the roles of actor, director, writer, and dramaturge, Mara brings a holistic and deeply empathetic perspective to every collaborative project.
                    </p>
                    <p>
                        Whether stepping into the spotlight or shaping the narrative from behind the scenes, their work is characterized by a commitment to authenticity and innovation. Working across Canada, they have cultivated a dynamic practice that challenges conventions and explores the profound depths of human connection.
                    </p>
                    <a href="#contact" className="btn btn-outline" style={{ marginTop: '1.5rem' }}>Let's Collaborate</a>
                </div>
            </div>
            <style jsx>{`
        .about-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 4rem;
          align-items: center;
        }
        .about-image {
          aspect-ratio: 3/4;
          width: 100%;
          border-radius: var(--radius-lg);
          overflow: hidden;
          position: relative;
        }
        .image-placeholder {
          width: 100%;
          height: 100%;
          background: linear-gradient(45deg, var(--bg-secondary), var(--bg-primary));
        }
        .about-text h2 {
          font-size: 2.5rem;
          margin-bottom: 1.5rem;
        }
        .lead {
          font-size: 1.2rem;
          color: var(--text-primary);
          margin-bottom: 1rem;
          font-weight: 500;
        }
        .about-text p {
          color: var(--text-secondary);
          margin-bottom: 1.5rem;
          font-size: 1.05rem;
        }
        @media (max-width: 900px) {
          .about-grid {
            grid-template-columns: 1fr;
            gap: 2rem;
          }
          .about-image {
            max-width: 400px;
            margin: 0 auto;
          }
        }
      `}</style>
        </section>
    );
};

export default About;
