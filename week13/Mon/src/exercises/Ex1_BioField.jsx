import { useState } from 'react';

export default function Ex1_BioField() {
  const [bio, setBio] = useState('');
  const MAX = 200;
  const remaining = MAX - bio.length;

  return (
    <section style={box}>
      <h3 style={h3}>Exercise 1 — Live Character Counter</h3>
      <textarea
        value={bio}
        onChange={(e) => setBio(e.target.value.slice(0, MAX))}
        disabled={bio.length >= MAX}
        rows={4}
        placeholder="Your bio"
        style={inp}
      />
      <p style={{ color: remaining < 20 ? '#dc2626' : '#64748b', fontSize: 13 }}>
        {bio.length} / {MAX}
      </p>
    </section>
  );
}

const box = { background: '#fff', border: '1px solid #bbf7d0', borderRadius: 12, padding: 20, marginBottom: 16 };
const h3 = { color: '#15803d', margin: '0 0 10px' };
const inp = { width: '100%', padding: 8, border: '1px solid #cbd5e1', borderRadius: 6, boxSizing: 'border-box' };