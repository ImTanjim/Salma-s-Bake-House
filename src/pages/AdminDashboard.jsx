import { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  Check,
  ExternalLink,
  ImagePlus,
  LogOut,
  PackageCheck,
  Pencil,
  Plus,
  Save,
  Sparkles,
  Trash2,
  Upload,
  UserRound,
  X,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { cakeApi } from '../lib/api';
import Navbar from '../components/Navbar';

const CATEGORIES = ['Birthday', 'Wedding', 'Cupcake', 'Pastry', 'Custom'];
const EMPTY_FORM = {
  name: '',
  category: 'Birthday',
  price: '',
  details: '',
  is_available: true,
};

export default function AdminDashboard() {
  const { token, logout, user } = useAuth();
  const navigate = useNavigate();
  const fileInput = useRef(null);
  const previewUrl = useRef('');
  const [cakes, setCakes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [selectedFile, setSelectedFile] = useState(null);
  const [imagePreview, setImagePreview] = useState('');
  const [removeImage, setRemoveImage] = useState(false);
  const [message, setMessage] = useState({ text: '', type: 'success' });

  const setPreview = (url) => {
    if (previewUrl.current) {
      URL.revokeObjectURL(previewUrl.current);
      previewUrl.current = '';
    }
    if (url.startsWith('blob:')) previewUrl.current = url;
    setImagePreview(url);
  };

  useEffect(() => () => {
    if (previewUrl.current) URL.revokeObjectURL(previewUrl.current);
  }, []);

  useEffect(() => {
    if (!token) {
      navigate('/admin/login', { replace: true });
      return;
    }

    cakeApi.list()
      .then(({ data }) => setCakes(data))
      .catch(() => setMessage({ text: 'Could not load your cake catalog.', type: 'error' }))
      .finally(() => setLoading(false));
  }, [token, navigate]);

  const resetForm = () => {
    setEditing(null);
    setForm(EMPTY_FORM);
    setSelectedFile(null);
    setRemoveImage(false);
    setPreview('');
    if (fileInput.current) fileInput.current.value = '';
  };

  const handleImageChange = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
      setMessage({ text: 'Choose a JPG, PNG, or WEBP image.', type: 'error' });
      event.target.value = '';
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      setMessage({ text: 'Choose an image smaller than 2 MB.', type: 'error' });
      event.target.value = '';
      return;
    }

    setSelectedFile(file);
    setRemoveImage(false);
    setPreview(URL.createObjectURL(file));
    setMessage({ text: '', type: 'success' });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSaving(true);
    setMessage({ text: '', type: 'success' });

    const formData = new FormData();
    formData.append('name', form.name.trim());
    formData.append('category', form.category);
    formData.append('price', form.price);
    formData.append('details', form.details.trim());
    formData.append('is_available', String(form.is_available));
    if (selectedFile) formData.append('image', selectedFile);
    if (removeImage) formData.append('remove_image', 'true');

    try {
      if (editing) {
        await cakeApi.update(editing.id, formData);
        setMessage({ text: `${form.name} updated.`, type: 'success' });
      } else {
        await cakeApi.create(formData);
        setMessage({ text: `${form.name} added to your collection.`, type: 'success' });
      }
      const { data } = await cakeApi.list();
      setCakes(data);
      resetForm();
    } catch (error) {
      setMessage({
        text: error.message || (editing ? 'Could not update this cake.' : 'Could not add this cake.'),
        type: 'error',
      });
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (cake) => {
    setEditing(cake);
    setForm({
      name: cake.name,
      category: CATEGORIES.includes(cake.category) ? cake.category : 'Custom',
      price: String(cake.price),
      details: cake.details || '',
      is_available: cake.is_available,
    });
    setSelectedFile(null);
    setRemoveImage(false);
    setPreview(cake.image_path || '/cake-demo.svg');
    if (fileInput.current) fileInput.current.value = '';
    document.getElementById('cake-editor')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleDelete = async (cake) => {
    if (!window.confirm(`Delete "${cake.name}" and its saved image?`)) return;
    try {
      await cakeApi.remove(cake.id);
      setCakes((current) => current.filter((item) => item.id !== cake.id));
      if (editing?.id === cake.id) resetForm();
      setMessage({ text: `${cake.name} and its image were deleted.`, type: 'success' });
    } catch (error) {
      setMessage({ text: error.message || 'Could not delete this cake.', type: 'error' });
    }
  };

  const handleToggle = async (cake) => {
    const formData = new FormData();
    formData.append('name', cake.name);
    formData.append('category', cake.category);
    formData.append('price', String(cake.price));
    formData.append('details', cake.details || '');
    formData.append('is_available', String(!cake.is_available));

    try {
      await cakeApi.update(cake.id, formData);
      setCakes((current) => current.map((item) =>
        item.id === cake.id ? { ...item, is_available: !item.is_available } : item
      ));
    } catch (error) {
      setMessage({ text: error.message || 'Could not update availability.', type: 'error' });
    }
  };

  const availableCount = cakes.filter((cake) => cake.is_available).length;

  if (loading) {
    return (
      <div className="min-h-screen bg-cream">
        <Navbar />
        <div className="flex min-h-[60vh] items-center justify-center">
          <p className="text-sm text-brown/60">Loading your cake studio...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-shell min-h-screen">
      <Navbar />
      <main className="mx-auto max-w-7xl px-5 py-8 sm:px-8 sm:py-12 lg:px-12">
        <section className="admin-welcome relative mb-8 overflow-hidden rounded-[1.75rem] px-6 py-7 text-white sm:px-9 sm:py-9">
          <div className="relative z-10 flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
            <div>
              <p className="mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-white/70">
                <Sparkles size={14} /> Your little cake studio
              </p>
              <h1 className="serif text-4xl font-medium sm:text-5xl">Good things are baking.</h1>
              <p className="mt-2 text-sm text-white/70">Manage your menu, images, and what&apos;s ready to order.</p>
            </div>
            <div className="flex items-center gap-3">
              <a
                href="https://salmasbakehouse.netlify.app/admin"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-white/10"
              >
                <ExternalLink size={16} /> Netlify admin
              </a>
              <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2.5 text-sm text-white/90">
                <UserRound size={16} /> {user?.username || 'Admin'}
              </span>
              <button
                type="button"
                onClick={() => { logout(); navigate('/admin/login', { replace: true }); }}
                className="inline-flex items-center gap-2 rounded-full border border-white/25 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-white/10"
              >
                <LogOut size={16} /> Sign out
              </button>
            </div>
          </div>
          <span className="admin-welcome-orb absolute -right-10 -top-20 h-64 w-64 rounded-full" />
          <span className="admin-welcome-orb admin-welcome-orb-small absolute -bottom-36 right-1/4 h-56 w-56 rounded-full" />
        </section>

        {message.text && (
          <div
            role={message.type === 'error' ? 'alert' : 'status'}
            className={`mb-6 flex items-center gap-3 rounded-2xl border px-4 py-3 text-sm ${
              message.type === 'success'
                ? 'border-green-200 bg-green-50 text-green-800'
                : 'border-red-200 bg-red-50 text-red-800'
            }`}
          >
            {message.type === 'success' ? <Check size={18} /> : <AlertCircle size={18} />}
            <span className="flex-1">{message.text}</span>
            <button type="button" aria-label="Dismiss message" onClick={() => setMessage({ text: '', type: 'success' })}>
              <X size={16} />
            </button>
          </div>
        )}

        <section className="mb-8 grid gap-4 sm:grid-cols-3">
          <div className="admin-stat">
            <span className="admin-stat-icon"><ImagePlus size={19} /></span>
            <div><p>Total creations</p><strong>{cakes.length}</strong></div>
          </div>
          <div className="admin-stat">
            <span className="admin-stat-icon"><PackageCheck size={19} /></span>
            <div><p>Ready to order</p><strong>{availableCount}</strong></div>
          </div>
          <div className="admin-stat">
            <span className="admin-stat-icon"><Sparkles size={19} /></span>
            <div><p>Taking a little break</p><strong>{cakes.length - availableCount}</strong></div>
          </div>
        </section>

        <div className="grid items-start gap-7 lg:grid-cols-[minmax(290px,0.82fr)_minmax(0,1.8fr)]">
          <section id="cake-editor" className="admin-panel scroll-mt-24">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <p className="admin-kicker">{editing ? 'Make it yours' : 'Add to the menu'}</p>
                <h2 className="serif mt-1 text-3xl font-medium text-brown">
                  {editing ? 'Edit a cake' : 'New creation'}
                </h2>
              </div>
              <span className="admin-form-icon">{editing ? <Pencil size={20} /> : <Plus size={22} />}</span>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="cake-name">Cake name</label>
                <input
                  id="cake-name"
                  value={form.name}
                  onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))}
                  placeholder="e.g. Strawberry daydream"
                  maxLength={100}
                  required
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="cake-category">Category</label>
                  <select
                    id="cake-category"
                    value={form.category}
                    onChange={(event) => setForm((current) => ({ ...current, category: event.target.value }))}
                  >
                    {CATEGORIES.map((category) => <option key={category}>{category}</option>)}
                  </select>
                </div>
                <div>
                  <label htmlFor="cake-price">Price (BDT)</label>
                  <input
                    id="cake-price"
                    type="number"
                    min="1"
                    step="1"
                    value={form.price}
                    onChange={(event) => setForm((current) => ({ ...current, price: event.target.value }))}
                    placeholder="1250"
                    required
                  />
                </div>
              </div>
              <div>
                <label htmlFor="cake-details">A little description</label>
                <textarea
                  id="cake-details"
                  rows={3}
                  maxLength={500}
                  value={form.details}
                  onChange={(event) => setForm((current) => ({ ...current, details: event.target.value }))}
                  placeholder="Flavours, size, and what makes it special..."
                />
              </div>

              <label className="admin-stock-toggle">
                <input
                  type="checkbox"
                  checked={form.is_available}
                  onChange={(event) => setForm((current) => ({ ...current, is_available: event.target.checked }))}
                  className="h-4 w-4 accent-brown"
                />
                <span><strong>Available to order</strong><small>Show this cake as available in the shop</small></span>
              </label>

              <div>
                <span className="mb-2 block text-sm font-medium text-brown/70">Cake photo</span>
                {imagePreview && !removeImage ? (
                  <div className="admin-image-preview relative mb-3 overflow-hidden rounded-2xl">
                    <img src={imagePreview} alt={selectedFile ? 'New cake image preview' : `${form.name} current image`} className="h-44 w-full object-cover" />
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedFile(null);
                        setRemoveImage(true);
                        setPreview('');
                        if (fileInput.current) fileInput.current.value = '';
                      }}
                      className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-2 text-xs font-semibold text-red-700 shadow-sm transition hover:bg-white"
                    >
                      <Trash2 size={14} /> Remove photo
                    </button>
                  </div>
                ) : (
                  <div className="admin-no-image mb-3 flex h-28 flex-col items-center justify-center rounded-2xl">
                    <ImagePlus size={23} />
                    <span className="mt-2 text-xs">{removeImage ? 'Photo will be removed when saved' : 'No photo selected'}</span>
                  </div>
                )}
                <label htmlFor="cake-image" className="admin-upload inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition">
                  <Upload size={16} /> {imagePreview ? 'Choose a different image' : 'Upload an image'}
                </label>
                <input
                  ref={fileInput}
                  id="cake-image"
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  onChange={handleImageChange}
                  className="sr-only"
                />
                <p className="mt-2 text-center text-xs text-brown/45">JPG, PNG, or WEBP · up to 2 MB · saved in this browser</p>
              </div>

              <button type="submit" disabled={saving} className="gold-btn inline-flex w-full items-center justify-center gap-2 disabled:cursor-not-allowed disabled:opacity-60">
                {saving ? <><Save size={16} /> Saving...</> : <>{editing ? <Save size={16} /> : <Plus size={17} />}{editing ? 'Save changes' : 'Add cake to menu'}</>}
              </button>
              {editing && (
                <button type="button" onClick={resetForm} className="w-full rounded-full border border-brown/15 px-5 py-3 text-sm font-semibold text-brown/70 transition hover:bg-brown/5">
                  Cancel editing
                </button>
              )}
            </form>
          </section>

          <section>
            <div className="mb-5 flex items-end justify-between gap-4">
              <div>
                <p className="admin-kicker">Your lovely lineup</p>
                <h2 className="serif mt-1 text-3xl font-medium text-brown sm:text-4xl">Cake collection</h2>
              </div>
              <span className="rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-brown/55 shadow-sm">{cakes.length} items</span>
            </div>
            {cakes.length ? (
              <div className="grid gap-4 sm:grid-cols-2">
                {cakes.map((cake) => (
                  <article key={cake.id} className="admin-cake-card overflow-hidden">
                    <div className="relative">
                      <img
                        src={cake.image_path || '/cake-demo.svg'}
                        alt={cake.name}
                        className="h-48 w-full object-cover"
                        onError={(event) => {
                          if (!event.currentTarget.src.endsWith('/cake-demo.svg')) {
                            event.currentTarget.src = '/cake-demo.svg';
                          }
                        }}
                      />
                      <span className={`admin-status absolute left-3 top-3 ${cake.is_available ? 'admin-status-live' : 'admin-status-paused'}`}>
                        <span />{cake.is_available ? 'Available' : 'Paused'}
                      </span>
                      <span className="admin-category absolute right-3 top-3">{cake.category}</span>
                    </div>
                    <div className="p-4">
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <h3 className="serif truncate text-2xl font-semibold text-brown">{cake.name}</h3>
                          <p className="mt-1 text-sm font-semibold text-brown/65">৳{Number(cake.price).toLocaleString()}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleToggle(cake)}
                          aria-label={`${cake.is_available ? 'Pause' : 'Make available'} ${cake.name}`}
                          title={cake.is_available ? 'Pause orders' : 'Make available'}
                          className={`admin-toggle shrink-0 ${cake.is_available ? 'admin-toggle-on' : ''}`}
                        >
                          <span />
                        </button>
                      </div>
                      {cake.details && <p className="mt-3 line-clamp-2 text-sm leading-5 text-brown/55">{cake.details}</p>}
                      <div className="mt-4 flex gap-2 border-t border-brown/10 pt-3">
                        <button
                          type="button"
                          onClick={() => handleEdit(cake)}
                          className="admin-card-action flex-1"
                        >
                          <Pencil size={15} /> Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(cake)}
                          aria-label={`Delete ${cake.name} and its image`}
                          className="admin-card-delete"
                        >
                          <Trash2 size={16} /><span className="sr-only">Delete</span>
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="admin-empty rounded-3xl px-6 py-14 text-center">
                <ImagePlus className="mx-auto text-brown/35" size={35} />
                <h3 className="serif mt-4 text-2xl font-semibold text-brown">Your menu is ready for its first cake.</h3>
                <p className="mt-2 text-sm text-brown/55">Add a creation with the form and it will appear here.</p>
              </div>
            )}
          </section>
        </div>
      </main>
    </div>
  );
}
