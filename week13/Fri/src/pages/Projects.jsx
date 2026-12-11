import { useState } from 'react';
import { Link } from 'react-router-dom';
import { projects } from '../data';

export default function Projects() {
  const [tech, setTech] = useState('All');
  const filtered = tech === 'All' ? projects : projects.filter((p) => p.tech === tech);

  return (
    <section>
      <h2 style={{ color: '#15803d' }}>Projects</h2>
      <div style={{ display: 'flex', gap: 8, margin: '12px 0' }}>
        {['All', 'React', 'JavaScript', 'CSS'].map((t) => (
          <button
            key={t}
            onClick={() => setTech(t)}
            style={{ padding: '6px 14px', borderRadius: 6, border: '1px solid #15803d', background: tech === t ? '#15803d' : '#fff', color: tech === t ? '#fff' : '#15803d', cursor: 'pointer' }}
          >
            {t}
          </button>
        ))}
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 16 }}>
        {filtered.map((p) => (
          <div key={p.id} style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: 10, padding: 18 }}>
            <h3 style={{ color: '#15803d' }}>{p.title}</h3>
            <p style={{ fontSize: 13, color: '#64748b' }}>{p.description}</p>
            <Link to={`/projects/${p.id}`} style={{ color: '#10b981', fontWeight: 600 }}>View Details →</Link>
          </div>
        ))}
      </div>
    </section>
  );
}