
function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <a href="#home" className="logo">
          Ajay<span>.</span>
        </a>

        <p>
          Designed & Built by Gautam
        </p>

        <a href="#home" className="back-to-top">
          Back to Top ↑
        </a>
      </div>

      <div className="footer-bottom">
        © {new Date().getFullYear()} Ajay. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
