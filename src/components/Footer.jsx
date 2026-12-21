import './footer.css';

function Footer() {
  return (
    <footer id="contact" className="footer">
      <div className="footer-inner">
        <h3>Let's Build Something Together</h3>
        <p className="footer-sub">
          Open to Software Engineering, ML Engineering, and internship opportunities.
        </p>
        <div className="footer-links">
          <a href="mailto:aarav.sharma@example.com">Email</a>
          <a href="https://github.com/yourusername" target="_blank" rel="noreferrer">GitHub</a>
          <a href="https://linkedin.com/in/yourusername" target="_blank" rel="noreferrer">LinkedIn</a>
        </div>
        <p className="copyright">© 2026 Aarav Sharma. Built with React & Vite.</p>
      </div>
    </footer>
  );
}

export default Footer;