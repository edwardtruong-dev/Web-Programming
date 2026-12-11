import { Link } from 'react-router-dom';

export default function Ex3_Success() {
  return (
    <section style={{ padding: 24, background: '#ecfdf5', borderRadius: 10 }}>
      <h2 style={{ color: '#15803d' }}>Submission Successful</h2>
      <Link to="/" style={{ color: '#15803d' }}>Back to Home</Link>
    </section>
  );
}