import { Link } from 'react-router-dom';

function Header() {
  return (
    <header>
      <div className="nav-bar">
        <div className="logo">Sports</div>
        <ul className="nav-links">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/sports">Sports</Link></li>
          <li><Link to="/trivia">Trivia</Link></li>
          <li><Link to="/table">Table</Link></li>
          <li><Link to="/register">Register</Link></li>
        </ul>
      </div>
    </header>
  );
}

export default Header;
