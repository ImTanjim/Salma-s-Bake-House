import axios from 'axios';
import { demoCakes, getDemoCake, loadDemoCakes, saveDemoCakes } from './demoData';

const API_BASE = import.meta.env.VITE_API_URL || '/api';
const DEMO_MODE = import.meta.env.VITE_DEMO_MODE !== 'false';
const DEMO_ADMIN_USERNAME = 'admin';
const DEMO_ADMIN_PASSWORD = 'admin1234';

const api = axios.create({
  baseURL: API_BASE,
  headers: { 'Content-Type': 'application/json' },
});

// Attach JWT to every request when present (admin actions).
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// In demo mode or when the API is unreachable/database-disabled, keep the
// public storefront usable with the bundled sample catalog.
const demoFallback = (fn, demoValue) => async (...args) => {
  if (DEMO_MODE) {
    return { data: demoValue };
  }

  try {
    const res = await fn(...args);
    return res;
  } catch (err) {
    if (!err.response || err.response.status >= 500) {
      return { data: demoValue };
    }
    throw err;
  }
};

const readImageData = async (file) => {
  const imageUrl = URL.createObjectURL(file);

  try {
    const image = new Image();
    image.src = imageUrl;
    await image.decode();

    const scale = Math.min(1, 1200 / Math.max(image.naturalWidth, image.naturalHeight));
    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
    canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
    const context = canvas.getContext('2d');
    if (!context) {
      throw new Error('Could not prepare the selected image.');
    }

    context.fillStyle = '#fffaf4';
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.drawImage(image, 0, 0, canvas.width, canvas.height);

    for (const quality of [0.82, 0.72, 0.62, 0.52, 0.42]) {
      const imageData = canvas.toDataURL('image/jpeg', quality);
      if (imageData.length <= 550_000) {
        return imageData;
      }
    }

    throw new Error('This image is too large to save locally. Choose a smaller image.');
  } finally {
    URL.revokeObjectURL(imageUrl);
  }
};

const makeDemoCake = async (formData, id, existingCake) => {
  const image = formData.get('image');
  const imagePath = image instanceof File && image.size > 0
    ? await readImageData(image)
    : formData.get('remove_image') === 'true'
      ? '/cake-demo.svg'
    : existingCake?.image_path || '/cake-demo.svg';
  const now = new Date().toISOString();

  return {
    id,
    name: String(formData.get('name') || ''),
    category: String(formData.get('category') || ''),
    price: Number(formData.get('price')),
    details: String(formData.get('details') || ''),
    image_path: imagePath,
    is_available: formData.get('is_available') !== 'false',
    created_at: existingCake?.created_at || now,
    updated_at: now,
  };
};

export const cakeApi = {
  list: () => DEMO_MODE
    ? Promise.resolve({ data: loadDemoCakes() })
    : demoFallback(() => api.get('/cakes'), demoCakes)(),
  get: (id) => DEMO_MODE
    ? Promise.resolve({ data: getDemoCake(id) })
    : demoFallback(() => api.get(`/cakes/${id}`), getDemoCake(id))(),
  create: async (formData) => {
    if (!DEMO_MODE) {
      return api.post('/cakes', formData, { headers: { 'Content-Type': 'multipart/form-data' } });
    }

    const cakes = loadDemoCakes();
    const id = Math.max(0, ...cakes.map((cake) => cake.id)) + 1;
    const cake = await makeDemoCake(formData, id);
    saveDemoCakes([cake, ...cakes]);
    return { data: cake };
  },
  update: async (id, formData) => {
    if (!DEMO_MODE) {
      return api.put(`/cakes/${id}`, formData, { headers: { 'Content-Type': 'multipart/form-data' } });
    }

    const cakes = loadDemoCakes();
    const existingCake = cakes.find((cake) => cake.id === Number(id));
    if (!existingCake) {
      throw new Error('Cake not found in demo data.');
    }
    const updatedCake = await makeDemoCake(formData, existingCake.id, existingCake);
    saveDemoCakes(cakes.map((cake) => cake.id === updatedCake.id ? updatedCake : cake));
    return { data: updatedCake };
  },
  remove: async (id) => {
    if (!DEMO_MODE) {
      return api.delete(`/cakes/${id}`);
    }

    const cakes = loadDemoCakes();
    const updatedCakes = cakes.filter((cake) => cake.id !== Number(id));
    if (updatedCakes.length === cakes.length) {
      throw new Error('Cake not found in demo data.');
    }
    saveDemoCakes(updatedCakes);
    return { data: { message: 'cake deleted' } };
  },
};

export const adminApi = {
  login: (credentials) => {
    if (!DEMO_MODE) {
      return api.post('/admin/login', credentials);
    }
    if (
      credentials.username !== DEMO_ADMIN_USERNAME
      || credentials.password !== DEMO_ADMIN_PASSWORD
    ) {
      return Promise.reject(new Error('Invalid demo credentials.'));
    }
    return Promise.resolve({
      data: {
        token: 'demo-admin-session',
        user: { id: 0, username: DEMO_ADMIN_USERNAME },
      },
    });
  },
};

export default api;
