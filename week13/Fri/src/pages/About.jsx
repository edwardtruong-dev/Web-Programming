const skills = ['HTML5', 'CSS3', 'JavaScript', 'React', 'Node.js', 'Computer Engineering'];

export default function About() {
  return (
    <section style={{ background: '#fff', padding: 24, borderRadius: 12, border: '1px solid #e2e8f0' }}>
      <h2 style={{ color: '#15803d' }}>About Me</h2>
      <p><strong>Truong Phat Thuan (Edward)</strong> — Undergraduate in Computer Engineering at Gachon University.</p>
      <h3>Skills</h3>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        {skills.map((s) => (
          <span key={s} style={{ background: '#dcfce7', color: '#15803d', padding: '4px 12px', borderRadius: 999, fontSize: 13, fontWeight: 600 }}>
            {s}
          </span>
        ))}
      </div>
    </section>
  );
}