'use client';
import { useEffect, useState, type FormEvent } from 'react';

const API = process.env.NEXT_PUBLIC_API_URL || '';
type NewsItem = {
  id: number;
  title_uz: string;
  content_uz: string;
  cover_url?: string | null;
  status: string;
};

export default function AdminPanel() {
  const [token, setToken] = useState('');
  const [user, setUser] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [items, setItems] = useState<NewsItem[]>([]);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [image, setImage] = useState('');
  const [status, setStatus] = useState('published');
  const [editingId, setEditingId] = useState<number | null>(null);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');

  async function load(t: string) {
    const r = await fetch(`${API}/api/v1/admin/news`, {
      headers: { Authorization: `Bearer ${t}` },
    });
    if (!r.ok) {
      setToken('');
      setUser('');
      window.localStorage.removeItem('chdpu_admin_token');
      return;
    }
    setItems(await r.json());
  }

  useEffect(() => {
    const saved = window.localStorage.getItem('chdpu_admin_token');
    if (saved) {
      setToken(saved);
      void load(saved);
    }
  }, []);

  async function signIn(e: FormEvent) {
    e.preventDefault();
    setBusy(true);
    setMessage('');
    try {
      const r = await fetch(`${API}/api/v1/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const d = await r.json();
      if (!r.ok) throw new Error(d.detail || 'Kirish amalga oshmadi');
      window.localStorage.setItem('chdpu_admin_token', d.access_token);
      setToken(d.access_token);
      setUser(d.full_name);
      await load(d.access_token);
    } catch (err) {
      setMessage(err instanceof Error ? err.message : 'Server bilan aloqa yo‘q');
    } finally {
      setBusy(false);
    }
  }

  async function upload(file?: File) {
    if (!file || !token) return;
    setBusy(true);
    setMessage('Rasm yuklanmoqda…');
    try {
      const b = new FormData();
      b.append('file', file);
      const r = await fetch(`${API}/api/v1/admin/uploads`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
        body: b,
      });
      const d = await r.json();
      if (!r.ok) throw new Error(d.detail || 'Rasm yuklanmadi');
      setImage(d.url);
      setMessage('Rasm muvaffaqiyatli yuklandi');
    } catch (err) {
      setMessage(err instanceof Error ? err.message : 'Rasm yuklashda xatolik');
    } finally {
      setBusy(false);
    }
  }

  function resetEditor() {
    setTitle('');
    setContent('');
    setImage('');
    setStatus('published');
    setEditingId(null);
    setMessage('');
  }

  function startEdit(item: NewsItem) {
    setEditingId(item.id);
    setTitle(item.title_uz || '');
    setContent(item.content_uz || '');
    setImage(item.cover_url || '');
    setStatus(item.status || 'draft');
    setMessage('Yangilik tahrirlash uchun yuklandi');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  async function saveNews(e: FormEvent) {
    e.preventDefault();
    setBusy(true);
    setMessage('');
    try {
      const editing = editingId !== null;
      const r = await fetch(
        editing ? `${API}/api/v1/admin/news/${editingId}` : `${API}/api/v1/admin/news`,
        {
          method: editing ? 'PATCH' : 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            title_uz: title,
            content_uz: content,
            cover_url: image || null,
            status,
          }),
        },
      );
      const d = await r.json();
      if (!r.ok) throw new Error(d.detail || 'Saqlashda xatolik');
      const wasPublished = status === 'published';
      resetEditor();
      setMessage(editing
        ? 'Yangilikdagi o‘zgarishlar saqlandi'
        : wasPublished ? 'Yangilik saytga joylandi' : 'Qoralama saqlandi');
      await load(token);
    } catch (err) {
      setMessage(err instanceof Error ? err.message : 'Saqlashda xatolik');
    } finally {
      setBusy(false);
    }
  }

  async function remove(id: number) {
    if (!window.confirm('Ushbu yangilikni o‘chirishni tasdiqlaysizmi?')) return;
    const r = await fetch(`${API}/api/v1/admin/news/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
    if (r.ok) {
      if (editingId === id) resetEditor();
      await load(token);
      setMessage('Yangilik o‘chirildi');
    } else {
      setMessage('O‘chirish amalga oshmadi');
    }
  }

  function logout() {
    window.localStorage.removeItem('chdpu_admin_token');
    setToken('');
    setUser('');
    setItems([]);
    resetEditor();
  }

  if (!API) return <div className="admin-wrap"><div className="admin-box"><h1>Admin panel</h1><p>NEXT_PUBLIC_API_URL sozlanmagan. Render frontend xizmatining Environment bo‘limida backend API manzilini kiriting.</p></div></div>;

  if (!token) return (
    <div className="admin-wrap">
      <form className="admin-box admin-login" onSubmit={signIn}>
        <p className="eyebrow">CHDPU · ADMIN</p><h1>Admin panelga kirish</h1>
        <label>Email<input type="email" value={email} onChange={e => setEmail(e.target.value)} required /></label>
        <label>Parol<input type="password" value={password} onChange={e => setPassword(e.target.value)} required /></label>
        <button className="btn" disabled={busy}>{busy ? 'Kuting…' : 'Kirish'}</button>
        {message && <p className="admin-message">{message}</p>}
      </form>
    </div>
  );

  return (
    <main className="admin-wrap">
      <div className="admin-dashboard">
        <div className="admin-heading">
          <div><p className="eyebrow">CHDPU · BOSHQARUV</p><h1>Yangiliklarni boshqarish</h1><p>{user || 'Administrator'}</p></div>
          <button className="btn outline" onClick={logout}>Chiqish</button>
        </div>

        <form className="admin-box admin-editor" onSubmit={saveNews}>
          <h2>{editingId !== null ? 'Yangilikni tahrirlash' : 'Yangi yangilik joylash'}</h2>
          <label>Sarlavha<input value={title} onChange={e => setTitle(e.target.value)} required minLength={3} maxLength={300} placeholder="Yangilik sarlavhasi" /></label>
          <label>Matn<textarea value={content} onChange={e => setContent(e.target.value)} rows={6} placeholder="Yangilik matnini kiriting…" /></label>
          <label>Kompyuterdan rasm tanlang<input type="file" accept="image/*" onChange={e => void upload(e.target.files?.[0])} /></label>
          {image && <div className="admin-image-preview"><img src={image} alt="Yangilik rasmi" /><button type="button" className="btn outline" onClick={() => setImage('')}>Rasmni olib tashlash</button></div>}
          <label>Rasm manzili (ixtiyoriy)<input value={image} onChange={e => setImage(e.target.value)} placeholder="https://…" /></label>
          <label>Holati<select value={status} onChange={e => setStatus(e.target.value)}><option value="published">Saytda e’lon qilish</option><option value="draft">Qoralama sifatida saqlash</option></select></label>
          <div className="admin-actions">
            <button className="btn" disabled={busy || !title.trim()}>{busy ? 'Saqlanmoqda…' : editingId !== null ? 'O‘zgarishlarni saqlash' : 'Saqlash'}</button>
            {editingId !== null && <button type="button" className="btn outline" disabled={busy} onClick={resetEditor}>Bekor qilish</button>}
          </div>
          {message && <p className="admin-message">{message}</p>}
        </form>

        <section className="admin-box">
          <h2>Yangiliklar ({items.length})</h2>
          {items.length === 0 ? <p>Hozircha yangiliklar yo‘q.</p> : (
            <div className="admin-list">
              {items.map(item => (
                <article className="admin-list-item" key={item.id}>
                  {item.cover_url ? <img src={item.cover_url} alt="" /> : <div className="admin-thumb">CHDPU</div>}
                  <div className="admin-list-copy"><strong>{item.title_uz}</strong><small>{item.status === 'published' ? 'Saytda e’lon qilingan' : 'Qoralama'}</small><p>{item.content_uz.slice(0, 140)}</p></div>
                  <div className="admin-actions">
                    <button className="btn outline" onClick={() => startEdit(item)}>Tahrirlash</button>
                    <button className="btn danger" onClick={() => void remove(item.id)}>O‘chirish</button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
