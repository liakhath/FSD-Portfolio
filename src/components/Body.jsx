function Body() {
  const skillGroups = [
    {
      category: 'Languages',
      items: ['Python', 'JavaScript (ES6+)', 'SQL', 'C++'],
    },
    {
      category: 'Machine Learning & Data',
      items: ['scikit-learn', 'PyTorch', 'Pandas', 'NumPy', 'XGBoost', 'SHAP'],
    },
    {
      category: 'Web & Deployment',
      items: ['React', 'FastAPI', 'Flask', 'Streamlit', 'Docker', 'Git'],
    },
  ];

  const projects = [
    {
      title: 'Fake Product Identification System',
      description:
        'Tabular ML pipeline that flags counterfeit e-commerce listings using seller metadata, pricing anomalies, and review patterns.',
      metric: '94.2% F1-score',
      tags: ['Python', 'scikit-learn', 'Pandas', 'Streamlit'],
      github: 'https://github.com/yourusername/fake-product-detector',
      demo: 'https://your-demo-link.com',
    },
    {
      title: 'Smart Resume Screener & Matcher',
      description:
        'NLP-based web tool that parses PDF resumes and ranks candidates against job descriptions using semantic similarity.',
      metric: '4x faster screening',
      tags: ['Python', 'FastAPI', 'React', 'spaCy'],
      github: 'https://github.com/yourusername/resume-screener',
      demo: 'https://your-demo-link.com',
    },
    {
      title: 'DocuChat — RAG Knowledge Assistant',
      description:
        'Full-stack Q&A application allowing users to upload technical PDFs and query them with grounded, citation-backed answers.',
      metric: 'Sub-2s latency',
      tags: ['LangChain', 'FAISS', 'React', 'Python'],
      github: 'https://github.com/yourusername/docuchat-rag',
      demo: 'https://your-demo-link.com',
    },
    {
      title: 'DevTrack — ML Experiment Dashboard',
      description:
        'Lightweight React dashboard to log, filter, and compare model hyperparameters, accuracy curves, and confusion matrices.',
      metric: 'REST API + UI',
      tags: ['React', 'JavaScript', 'Chart.js', 'SQLite'],
      github: 'https://github.com/yourusername/devtrack',
      demo: 'https://your-demo-link.com',
    },
  ];

  return (
    <main className="body-content">
      {/* About Section */}
      <section id="about" className="section">
        <h2 className="section-title">About Me</h2>
        <div className="about-card">
          <p>
            I'm a Computer Science engineer focused on the intersection of{' '}
            <strong>software engineering</strong> and <strong>applied machine learning</strong>.
            From cleaning noisy datasets and training interpretable models to wrapping them in
            fast APIs and clean React interfaces, I enjoy owning the full lifecycle of a project.
          </p>
          <div className="stats-row">
            <div className="stat">
              <span className="stat-number">12+</span>
              <span className="stat-label">Projects Built</span>
            </div>
            <div className="stat">
              <span className="stat-number">4+</span>
              <span className="stat-label">ML Models Deployed</span>
            </div>
            <div className="stat">
              <span className="stat-number">B.Tech</span>
              <span className="stat-label">CS & AI (2026)</span>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="section">
        <h2 className="section-title">Technical Skills</h2>
        <div className="skills-grid">
          {skillGroups.map((group) => (
            <div key={group.category} className="skill-card">
              <h3>{group.category}</h3>
              <div className="tag-list">
                {group.items.map((skill) => (
                  <span key={skill} className="tag">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="section">
        <h2 className="section-title">Featured Projects</h2>
        <div className="projects-grid">
          {projects.map((project, index) => (
            <article key={index} className="project-card">
              <div className="project-header">
                <h3>{project.title}</h3>
                <span className="metric-badge">{project.metric}</span>
              </div>
              <p className="project-desc">{project.description}</p>
              <div className="tag-list">
                {project.tags.map((tag) => (
                  <span key={tag} className="tag tag-subtle">
                    {tag}
                  </span>
                ))}
              </div>
              <div className="project-links">
                <a href={project.github} target="_blank" rel="noreferrer">
                  Code ↗
                </a>
                <a href={project.demo} target="_blank" rel="noreferrer">
                  Live Demo ↗
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}

export default Body;