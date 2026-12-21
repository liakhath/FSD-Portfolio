function Header() {
  return (
    <header id="home" className="hero">
      <div className="hero-badge">Available for Software & ML Roles</div>
      <h1>
        Hi, I'm <span className="gradient-text">Aarav Sharma</span>
      </h1>
      <h2>Software & Machine Learning Engineer</h2>
      <p className="hero-subtext">
        I build scalable full-stack applications and deploy practical machine learning
        models—turning raw data into reliable, production-ready products.
      </p>
      <div className="hero-actions">
        <a href="#projects" className="btn btn-primary">View Projects</a>
        <a href="#contact" className="btn btn-secondary">Get in Touch</a>
      </div>
    </header>
  );
}

export default Header;