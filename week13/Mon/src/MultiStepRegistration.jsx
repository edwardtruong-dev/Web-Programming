import { useState } from 'react';

export default function MultiStepRegistration() {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    name: '',
    email: '',
    username: '',
    password: '',
    confirmPassword: '',
    role: 'Student',
    newsletter: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
  };

  const step1Valid = form.name.trim().length >= 2 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email);
  const step2Valid =
    form.username.length >= 3 &&
    !/\s/.test(form.username) &&
    form.password.length >= 8 &&
    form.confirmPassword === form.password;

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(form);
  };

  return (
    <section style={box}>
      <h3 style={h3}>Code Challenge — Multi-Step Registration (Step {step} of 3)</h3>
      <form onSubmit={handleSubmit}>
        {step === 1 && (
          <>
            <input name="name" value={form.name} onChange={handleChange} placeholder="Name (min 2 chars)" style={inp} />
            <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="Email" style={inp} />
          </>
        )}
        {step === 2 && (
          <>
            <input name="username" value={form.username} onChange={handleChange} placeholder="Username (min 3 chars, no spaces)" style={inp} />
            <input name="password" type="password" value={form.password} onChange={handleChange} placeholder="Password (min 8 chars)" style={inp} />
            <input name="confirmPassword" type="password" value={form.confirmPassword} onChange={handleChange} placeholder="Confirm Password" style={inp} />
          </>
        )}
        {step === 3 && (
          <>
            <div style={{ margin: '10px 0' }}>
              {['Student', 'TA', 'Instructor'].map((r) => (
                <label key={r} style={{ marginRight: 12 }}>
                  <input type="radio" name="role" value={r} checked={form.role === r} onChange={handleChange} /> {r}
                </label>
              ))}
            </div>
            <label>
              <input type="checkbox" name="newsletter" checked={form.newsletter} onChange={handleChange} /> Subscribe to newsletter
            </label>
            <pre style={{ background: '#ecfdf5', padding: 12, borderRadius: 8, marginTop: 10 }}>
              {JSON.stringify(form, null, 2)}
            </pre>
          </>
        )}

        <div style={{ display: 'flex', gap: 10, marginTop: 14 }}>
          {step > 1 && <button type="button" onClick={() => setStep(step - 1)} style={btnSec}>Previous</button>}
          {step < 3 && (
            <button type="button" onClick={() => setStep(step + 1)} disabled={step === 1 ? !step1Valid : !step2Valid} style={btn}>
              Next
            </button>
          )}
          {step === 3 && <button type="submit" style={btn}>Submit</button>}
        </div>
      </form>
    </section>
  );
}

const box = { background: '#fff', border: '1px solid #bbf7d0', borderRadius: 12, padding: 20, marginBottom: 16 };
const h3 = { color: '#15803d', margin: '0 0 10px' };
const inp = { width: '100%', padding: 8, border: '1px solid #cbd5e1', borderRadius: 6, marginTop: 8, boxSizing: 'border-box' };
const btn = { background: '#15803d', color: '#fff', border: 'none', padding: '8px 18px', borderRadius: 8, cursor: 'pointer', fontWeight: 600 };
const btnSec = { background: '#e2e8f0', color: '#1e293b', border: 'none', padding: '8px 18px', borderRadius: 8, cursor: 'pointer' };