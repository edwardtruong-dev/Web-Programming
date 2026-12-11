import { useState } from 'react';

const SKILLS = ['HTML', 'CSS', 'JavaScript', 'React', 'Node.js', 'Python'];

export default function Ex3_SkillPicker() {
  const [selected, setSelected] = useState([]);

  function toggle(skill, checked) {
    setSelected((prev) => (checked ? [...prev, skill] : prev.filter((s) => s !== skill)));
  }

  return (
    <section style={box}>
      <h3 style={h3}>Exercise 3 — Skills Checklist with Counter</h3>
      <p>Selected: {selected.length} / 3</p>
      {selected.length > 3 && <p style={{ color: '#dc2626' }}>Please select at most 3 skills.</p>}
      <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
        {SKILLS.map((skill) => (
          <label key={skill}>
            <input
              type="checkbox"
              checked={selected.includes(skill)}
              onChange={(e) => toggle(skill, e.target.checked)}
            />{' '}
            {skill}
          </label>
        ))}
      </div>
    </section>
  );
}

const box = { background: '#fff', border: '1px solid #bbf7d0', borderRadius: 12, padding: 20, marginBottom: 16 };
const h3 = { color: '#15803d', margin: '0 0 10px' };