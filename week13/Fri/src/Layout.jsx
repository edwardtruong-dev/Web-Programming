import { NavLink, Outlet } from 'react-router-dom';

const navStyle = ({ isActive }) => ({
  color: isActive ? '#10b981' : '#ffffff',
  fontWeight: isActive ? 700 : 400,
  textDecoration: 'none',
  marginLeft: 20,
});

export default function Layout() {
  return (
    <div style={{ fontFamily: 'Segoe UI, sans-serif', minHeight: '100vh', background: '#f8fafc', color: '#1e293b' }}>
      <nav style={{ background: '#1e293b', padding: '14px 32px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <strong style={{ color: '#fff' }}>EDWARD</strong>
        <div>
          <NavLink to="/" end style={navStyle}>Home</NavLink>
          <NavLink to="/about" style={navStyle}>About</NavLink>
          <NavLink to="/projects" style={navStyle}>Projects</NavLink>
          <NavLink to="/contact" style={navStyle}>Contact</NavLink>
        </div>
      </nav>
      <main style={{ maxWidth: 960, margin: '0 auto', padding: 28 }}>
        <Outlet />
      </main>
      <footer style={{ textAlign: 'center', padding: 20, color: '#64748b', fontSize: 13 }}>
        © 2026 Truong Phat Thuan · Gachon University
      </footer>
    </div>
  );
}