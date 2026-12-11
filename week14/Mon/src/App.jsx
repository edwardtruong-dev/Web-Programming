import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Projects from './pages/Projects';
import ProjectDetail from './pages/ProjectDetail';
import About from './pages/About';
import Ex2_PostDetail from './exercises/Ex2_PostDetail';

export default function App() {
  return (
    <BrowserRouter>
      <div style={{ maxWidth: 960, margin: '0 auto', padding: 24, fontFamily: 'Segoe UI, sans-serif' }}>
        <nav style={{ display: 'flex', gap: 16, marginBottom: 20 }}>
          <Link to="/" style={{ color: '#15803d', fontWeight: 600 }}>Projects</Link>
          <Link to="/about" style={{ color: '#15803d', fontWeight: 600 }}>About</Link>
          <Link to="/exercise2" style={{ color: '#15803d', fontWeight: 600 }}>Exercise 2</Link>
        </nav>
        <Routes>
          <Route path="/" element={<Projects />} />
          <Route path="/about" element={<About />} />
          <Route path="/projects/:name" element={<ProjectDetail />} />
          <Route path="/exercise2" element={<Ex2_PostDetail />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}