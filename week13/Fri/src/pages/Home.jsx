import { projects } from '../data';

export default function Home() {
  return (
    <section style={{ textAlign: 'center', padding: '40px 20px', background: '#ecfdf5', borderRadius: 12 }}>
      <h1 style={{ color: '#15803d' }}>TRUONG PHAT THUAN (EdwardTruong)</h1>
      <p>Computer Engineering Student · Gachon University International College</p>
      <div style={{ display: 'flex', justifyContent: 'center', gap: 28, marginTop: 24, flexWrap: 'wrap' }}>
        <div><strong>{projects.length}</strong><br />Projects</div>
        <div><strong>HTML / CSS / JS / React</strong><br />Technologies</div>
        <div><strong>2+ Years</strong><br />Coding</div>
      </div>
    </section>
  );
}