import { NavLink } from 'react-router-dom';

export default function Navbar() {
  return (
    <header className="topbar">
      <div className="brand">
        <div className="brand-icon">₹</div>
        <div>
          <h1>FinTrack</h1>
          <p>Financial Transaction Management</p>
        </div>
      </div>
      <nav className="nav-links" aria-label="Main navigation">
        <NavLink to="/" end>Dashboard</NavLink>
        <NavLink to="/transactions">Transactions</NavLink>
        <NavLink to="/create-account">Create Account</NavLink>
      </nav>
    </header>
  );
}
