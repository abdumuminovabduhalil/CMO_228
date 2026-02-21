import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="logo">🌟 Life Tracker</div>
      <div className="nav-links">
        <Link to="/">Dashboard</Link>
        <Link to="/add">Add</Link>
        <Link to="/stats">Stats</Link>
      </div>
    </nav>
  );
};

export default Navbar;