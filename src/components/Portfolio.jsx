import React from 'react';

const Portfolio = () => {
    const roles = [
        {
            title: 'Actor',
            description: 'Bringing characters to life with depth, vulnerability, and captivating stage presence. Experienced in classical theatre and contemporary works.',
        },
        {
            title: 'Director',
            description: 'Orchestrating the creative vision. Focusing on strong ensemble work, visual storytelling, and pushing the boundaries of traditional performance.',
        },
        {
            title: 'Writer',
            description: 'Crafting compelling narratives that resonate. Specializing in character-driven plays that explore identity, community, and the human condition.',
        },
        {
            title: 'Dramaturge',
            description: 'Nurturing new works and assisting playwrights in discovering the core of their stories. Providing structural analysis and thematic guidance.',
        }
    ];

    return (
        <section id="portfolio" className="section-container" style={{ paddingTop: '2rem' }}>
            <div className="portfolio-header">
                <h2>Expertise & <span className="text-accent">Work</span></h2>
                <p>A multifaceted approach to theatrical creation.</p>
            </div>

            <div className="roles-grid">
                {roles.map((role, idx) => (
                    <div key={idx} className="role-card glass-panel">
                        <h3>{role.title}</h3>
                        <p>{role.description}</p>
                    </div>
                ))}
            </div>
            <style jsx>{`
        .portfolio-header {
          text-align: center;
          margin-bottom: 4rem;
        }
        .portfolio-header h2 {
          font-size: 2.5rem;
          margin-bottom: 1rem;
        }
        .portfolio-header p {
          color: var(--text-secondary);
          font-size: 1.1rem;
        }
        .roles-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 2rem;
        }
        .role-card {
          padding: 2.5rem 2rem;
          transition: transform var(--transition-fast), border-color var(--transition-fast);
        }
        .role-card:hover {
          transform: translateY(-5px);
          border-color: var(--accent-primary);
        }
        .role-card h3 {
          font-size: 1.5rem;
          margin-bottom: 1rem;
          color: var(--text-primary);
        }
        .role-card p {
          color: var(--text-secondary);
          font-size: 0.95rem;
        }
      `}</style>
        </section>
    );
};

export default Portfolio;
