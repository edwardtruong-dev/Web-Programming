import { useParams, useNavigate, Link } from 'react-router-dom';
import { projects } from '../data';

export default function ProjectDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const project = projects.find((p) => p.id === id);

  if (!project) {
    return <p>Project not found. <Link to="/projects">Back to Projects</Link></p>;
  }

  return (
    <article style={{ background: '#fff', padding: 24, borderRadius: 12, border: '1px solid #e2e8f0' }}>
      <h2 style={{ color: '#15803d' }}>{project.title}</h2>
      <p><strong>Tech:</strong> {project.tech}</p>
      <p>{project.description}</p>
      <button onClick={() => navigate(-1)} style={{ marginTop: 12, padding: '8px 16px', background: '#15803d', color: '#fff', border: 'none', borderRadius: 6, cursor: 'pointer' }}>
        ← Back
      </button>
    </article>
  );
}