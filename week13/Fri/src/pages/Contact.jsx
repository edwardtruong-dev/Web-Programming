import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(form);
    navigate('/success', { replace: true });
  };

  return (
    <form onSubmit={handleSubmit} style={{ maxWidth: 480, display: 'flex', flexDirection: 'column', gap: 10 }}>
      <h2 style={{ color: '#15803d' }}>Contact</h2>
      <input name="name" required placeholder="Name" value={form.name} onChange={handleChange} style={{ padding: 8 }} />
      <input name="email" type="email" required placeholder="Email" value={form.email} onChange={handleChange} style={{ padding: 8 }} />
      <textarea name="message" required rows={4} placeholder="Message" value={form.message} onChange={handleChange} style={{ padding: 8 }} />
      <button type="submit" style={{ padding: 10, background: '#15803d', color: '#fff', border: 'none', borderRadius: 6, cursor: 'pointer' }}>Send</button>
    </form>
  );
}