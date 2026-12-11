import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <section style={{ padding: 24 }}>
      <h2>404 — Page Not Found</h2>
      <Link to="/" style={{ color: '#15803d' }}>Go Home</Link>
    </section>
  );
}