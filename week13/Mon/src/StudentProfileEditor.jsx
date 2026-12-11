import { useState, useRef } from 'react';

export default function StudentProfileEditor() {
  const [form, setForm] = useState({
    name: 'Truong Phat Thuan',
    studentId: '',
    major: 'Computer Engineering',
    year: '2',
    bio: '',
  });
  const [skills, setSkills] = useState(['react', 'forms', 'css']);
  const [skillInput, setSkillInput] = useState('');
  const [photo, setPhoto] = useState(null);
  const [errors, setErrors] = useState({});
  const [preview, setPreview] = useState(null);
  const fileRef = useRef(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleFile = () => {
    const file = fileRef.current?.files?.[0];
    if (file) setPhoto(URL.createObjectURL(file));
  };

  const addSkill = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      const s = skillInput.trim();
      if (s && !skills.includes(s)) setSkills((prev) => [...prev, s]);
      setSkillInput('');
    }
  };

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = 'Name is required';
    if (!/^\d{10}$/.test(form.studentId)) errs.studentId = 'ID must be exactly 10 digits';
    if (!form.major) errs.major = 'Major is required';
    if (!form.bio.trim()) errs.bio = 'Bio is required';
    else if (form.bio.length >= 200) errs.bio = 'Bio must be under 200 characters';
    if (!photo) errs.photo = 'Photo is required';
    return errs;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;
    setPreview({ ...form, skills, photo });
  };

  return (
    <section style={box}>
      <h3 style={h3}>Homework — Student Profile Editor</h3>
      <form onSubmit={handleSubmit} noValidate>
        <label htmlFor="name">Name</label>
        <input id="name" name="name" value={form.name} onChange={handleChange} aria-invalid={!!errors.name} aria-describedby="name-err" style={inp} />
        {errors.name && <span id="name-err" style={err}>{errors.name}</span>}

        <label htmlFor="studentId">Student ID (10 digits)</label>
        <input id="studentId" name="studentId" value={form.studentId} onChange={handleChange} placeholder="2026123456" aria-invalid={!!errors.studentId} aria-describedby="id-err" style={inp} />
        {errors.studentId && <span id="id-err" style={err}>{errors.studentId}</span>}

        <label htmlFor="major">Major</label>
        <select id="major" name="major" value={form.major} onChange={handleChange} style={inp}>
          <option value="Computer Engineering">Computer Engineering</option>
          <option value="Software Engineering">Software Engineering</option>
          <option value="Artificial Intelligence">Artificial Intelligence</option>
        </select>

        <fieldset style={{ border: '1px solid #cbd5e1', borderRadius: 6, padding: 8, margin: '10px 0' }}>
          <legend>Year</legend>
          {['1', '2', '3', '4'].map((y) => (
            <label key={y} style={{ marginRight: 12 }}>
              <input type="radio" name="year" value={y} checked={form.year === y} onChange={handleChange} /> Year {y}
            </label>
          ))}
        </fieldset>

        <label htmlFor="bio">Bio ({form.bio.length}/200)</label>
        <textarea id="bio" name="bio" rows={3} value={form.bio} onChange={handleChange} aria-invalid={!!errors.bio} aria-describedby="bio-err" style={inp} />
        {errors.bio && <span id="bio-err" style={err}>{errors.bio}</span>}

        <label htmlFor="skills">Skills (Enter to add)</label>
        <input id="skills" value={skillInput} onChange={(e) => setSkillInput(e.target.value)} onKeyDown={addSkill} style={inp} />
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', margin: '6px 0 10px' }}>
          {skills.map((s) => (
            <span key={s} style={{ background: '#dcfce7', color: '#15803d', padding: '2px 8px', borderRadius: 999, fontSize: 13 }}>
              [{s}] <button type="button" onClick={() => setSkills(skills.filter((x) => x !== s))} style={{ border: 'none', background: 'none', cursor: 'pointer' }}>x</button>
            </span>
          ))}
        </div>

        <label htmlFor="photo">Photo</label>
        <input id="photo" type="file" accept="image/*" ref={fileRef} onChange={handleFile} style={{ display: 'block', margin: '6px 0' }} />
        {errors.photo && <span style={err}>{errors.photo}</span>}

        <button type="submit" style={{ ...btn, marginTop: 10 }}>Submit</button>
      </form>

      {preview && (
        <article style={{ marginTop: 18, padding: 16, background: '#ecfdf5', border: '1px solid #10b981', borderRadius: 10 }}>
          <h4 style={{ color: '#15803d', margin: '0 0 8px' }}>PROFILE PREVIEW</h4>
          <img src={preview.photo} alt={preview.name} style={{ width: 64, height: 64, borderRadius: '50%', objectFit: 'cover' }} />
          <p><strong>{preview.name}</strong> · ID {preview.studentId} · Year {preview.year}</p>
          <p>{preview.major}</p>
          <p>{preview.bio}</p>
          <p>{preview.skills.map((s) => `[${s}]`).join(' ')}</p>
        </article>
      )}
    </section>
  );
}

const box = { background: '#fff', border: '1px solid #bbf7d0', borderRadius: 12, padding: 20, marginBottom: 16 };
const h3 = { color: '#15803d', margin: '0 0 10px' };
const inp = { width: '100%', padding: 8, border: '1px solid #cbd5e1', borderRadius: 6, margin: '4px 0 10px', boxSizing: 'border-box' };
const err = { color: '#dc2626', fontSize: 12, display: 'block', marginBottom: 8 };
const btn = { background: '#15803d', color: '#fff', border: 'none', padding: '8px 18px', borderRadius: 8, cursor: 'pointer', fontWeight: 600 };