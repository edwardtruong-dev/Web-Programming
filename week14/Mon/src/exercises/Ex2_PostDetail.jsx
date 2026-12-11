import { useState, useEffect } from 'react';

export default function Ex2_PostDetail() {
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();
    const load = async () => {
      try {
        const res = await fetch('https://jsonplaceholder.typicode.com/posts/1', {
          signal: controller.signal,
        });
        console.log('Status:', res.status);
        console.log('Content-Type:', res.headers.get('content-type'));
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        setPost(data);
      } catch (e) {
        if (e.name !== 'AbortError') setError(e.message);
      } finally {
        setLoading(false);
      }
    };
    load();
    return () => controller.abort();
  }, []);

  if (loading) return <p>Loading...</p>;
  if (error) return <p style={{ color: '#dc2626' }}>Error: {error}</p>;
  return <h2 style={{ color: '#15803d' }}>{post.title}</h2>;
}