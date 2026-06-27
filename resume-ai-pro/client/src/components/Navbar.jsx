import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">

      <div className="logo">
        Resume<span>AI</span>
      </div>

      <ul className="nav-links">
        <li>Home</li>
        <li>Templates</li>
        <li>Features</li>
        <li>Pricing</li>
      </ul>

      <div className="nav-buttons">
        <button className="login-btn">Login</button>
        <button className="signup-btn">Sign Up</button>
      </div>

    </nav>
  );
}

export default Navbar;