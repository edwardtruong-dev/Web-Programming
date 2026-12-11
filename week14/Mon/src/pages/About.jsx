import { useFetch } from '../hooks/useFetch';

const USERNAME = 'edwardtruong-dev';

export default function About() {
  const { data: user, loading, error } = useFetch(`https://api.github.com/users/${USERNAME}`);

  if (loading) return <p>Loading profile...</p>;
  if (error) return <p style={{ color: '#dc2626' }}>Error: {error}</p>;

  return (
    <section style={{ display: 'flex', gap: 16, alignItems: 'center', background: '#ecfdf5', padding: 20, borderRadius: 12 }}>
      <img src={user.avatar_url} alt={user.login} style={{ width: 72, height: 72, borderRadius: '50%' }} />
      <div>
        <h2 style={{ color: '#15803d', margin: 0 }}>{user.name || user.login}</h2>
        <p style={{ margin: '4px 0' }}>{user.bio || 'Computer Engineering @ Gachon University'}</p>
        <small>{user.followers} followers · {user.public_repos} repos</small>
      </div>
    </section>
  );
}