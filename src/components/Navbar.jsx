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
          <Link to="/">Home</Link>
          <Link to="/category/technology">Technology</Link>
          <Link to="/category/business">Business</Link>
          <Link to="/saved">Saved</Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;