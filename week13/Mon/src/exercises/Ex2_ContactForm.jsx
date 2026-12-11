import { useState } from 'react';

export default function Ex2_ContactForm() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [submittedName, setSubmittedName] = useState('');

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((p) => ({ ...p, [name]: value }));
    setErrors((p) => ({ ...p, [name]: '' }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    const errs = {};
    if (!form.name.trim()) errs.name = 'Name is required';
    if (!form.email.trim()) errs.email = 'Email is required';
    if (!form.message.trim()) errs.message = 'Message is required';
    if (Object.keys(errs).length) {
      setErrors(errs);
      return;
    }
    setSubmittedName(form.name);
    setForm({ name: '', email: '', message: '' });
  }

  return (
    <section style={box}>
      <h3 style={h3}>Exercise 2 — Contact Form with Validation</h3>
      {submittedName && (
        <p style={{ color: '#15803d', fontWeight: 600 }}>Thank you, {submittedName}! We'll be in touch.</p>
      )}
      <form onSubmit={handleSubmit}>
        {['name', 'email', 'message'].map((field) => (
          <div key={field} style={{ marginBottom: 10 }}>
            <label htmlFor={`ex2-${field}`} style={{ display: 'block', fontSize: 13, fontWeight: 600 }}>{field}</label>
            {field === 'message' ? (
              <textarea id={`ex2-${field}`} name={field} value={form[field]} onChange={handleChange} rows={4} style={inp} />
            ) : (
              <input id={`ex2-${field}`} name={field} value={form[field]} onChange={handleChange} style={inp} />
            )}
            {errors[field] && <p style={{ color: '#dc2626', fontSize: 13, margin: '4px 0 0' }}>{errors[field]}</p>}
          </div>
        ))}
        <button type="submit" style={btn}>Send</button>
      </form>
    </section>
  );
}

const box = { background: '#fff', border: '1px solid #bbf7d0', borderRadius: 12, padding: 20, marginBottom: 16 };
const h3 = { color: '#15803d', margin: '0 0 10px' };
const inp = { width: '100%', padding: 8, border: '1px solid #cbd5e1', borderRadius: 6, boxSizing: 'border-box' };
const btn = { background: '#15803d', color: '#fff', border: 'none', padding: '8px 18px', borderRadius: 8, cursor: 'pointer', fontWeight: 600 };