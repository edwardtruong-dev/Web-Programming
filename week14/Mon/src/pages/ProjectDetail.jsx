import { useParams, Link } from 'react-router-dom';
import { useFetch } from '../hooks/useFetch';

const USERNAME = 'edwardtruong-dev';

export default function ProjectDetail() {
  const { name } = useParams();
  const { data: repo, loading, error } = useFetch(`https://api.github.com/repos/${USERNAME}/${name}`);
  const { data: commits } = useFetch(`https://api.github.com/repos/${USERNAME}/${name}/commits?per_page=5`);

  if (loading) return <p>Loading...</p>;
  if (error) return <p style={{ color: '#dc2626' }}>Error: {error}</p>;

  return (
    <article style={{ background: '#fff', padding: 24, borderRadius: 12, border: '1px solid #e2e8f0' }}>
      <Link to="/" style={{ color: '#15803d' }}>← Back</Link>
      <h2 style={{ color: '#15803d' }}>{repo.full_name}</h2>
      <p>{repo.description || 'No description'}</p>
      <p>Stars: {repo.stargazers_count} · Forks: {repo.forks_count}</p>
      <h3>Recent Commits</h3>
      <ul>
        {Array.isArray(commits) && commits.map((c) => (
          <li key={c.sha}><code>{c.sha.slice(0, 7)}</code> {c.commit.message}</li>
        ))}
      </ul>
    </article>
  );
}