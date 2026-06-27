import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-top">

        <div className="footer-brand">
          <h2>Resume<span>AI</span></h2>
          <p>
            Build ATS-friendly resumes with AI in minutes.
            Designed for students, professionals & job seekers.
          </p>
        </div>

        <div className="footer-links">
          <h4>Product</h4>
          <a href="#">Templates</a>
          <a href="#">Features</a>
          <a href="#">AI Builder</a>
        </div>

        <div className="footer-links">
          <h4>Company</h4>
          <a href="#">About</a>
          <a href="#">Careers</a>
          <a href="#">Contact</a>
        </div>

        <div className="footer-links">
          <h4>Legal</h4>
          <a href="#">Privacy</a>
          <a href="#">Terms</a>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} ResumeAI. All rights reserved.</p>
      </div>

    </footer>
  );
}

export default Footer;
