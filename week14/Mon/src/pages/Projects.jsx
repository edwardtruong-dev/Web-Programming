import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useFetch } from '../hooks/useFetch';

const USERNAME = 'edwardtruong-dev';

export default function Projects() {
  const { data: repos, loading, error } = useFetch(
    `https://api.github.com/users/${USERNAME}/repos?sort=updated&per_page=10`
  );
  const [lang, setLang] = useState('All');

  if (loading) return <p>Loading repositories...</p>;
  if (error) return <p style={{ color: '#dc2626' }}>Error: {error}</p>;

  const filtered = lang === 'All' ? repos : repos.filter((r) => r.language === lang);

  return (
    <section>
      <h2 style={{ color: '#15803d' }}>GitHub Projects</h2>
      <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
        {['All', 'JavaScript', 'CSS', 'Python'].map((l) => (
          <button
            key={l}
            onClick={() => setLang(l)}
            style={{ padding: '6px 14px', borderRadius: 6, border: '1px solid #15803d', background: lang === l ? '#15803d' : '#fff', color: lang === l ? '#fff' : '#15803d', cursor: 'pointer' }}
          >
            {l}
          </button>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
        {filtered.map((repo) => (
          <div key={repo.id} style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: 10, padding: 16 }}>
            <h3 style={{ color: '#15803d', margin: '0 0 6px' }}>{repo.name}</h3>
            <p style={{ fontSize: 13, color: '#64748b' }}>{repo.description || 'No description'}</p>
            <p style={{ fontSize: 12 }}>
              {repo.language && <span style={{ background: '#dcfce7', color: '#15803d', padding: '2px 8px', borderRadius: 999, marginRight: 8 }}>{repo.language}</span>}
              Stars: {repo.stargazers_count} · Forks: {repo.forks_count}
            </p>
            {repo.topics?.length > 0 && (
              <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap', marginBottom: 8 }}>
                {repo.topics.map((t) => <small key={t} style={{ background: '#f1f5f9', padding: '2px 6px', borderRadius: 4 }}>#{t}</small>)}
              </div>
            )}
            <div style={{ display: 'flex', gap: 12 }}>
              <Link to={`/projects/${repo.name}`} style={{ color: '#15803d', fontWeight: 600 }}>Details</Link>
              <a href={repo.html_url} target="_blank" rel="noreferrer">GitHub</a>
              {repo.homepage && <a href={repo.homepage} target="_blank" rel="noreferrer">Live Demo</a>}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}