import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="nav-container">
        <h2 className="logo">
          <Link to="/">NewsApp</Link>
        </h2>

        <div className="nav-links">
          <Link to="/" className="nav-link">Home</Link>
          <Link to="/category/technology" className="nav-link">Technology</Link>
          <Link to="/category/business" className="nav-link">Business</Link>
          <Link to="/saved" className="nav-link">Saved</Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;