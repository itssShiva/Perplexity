// Origin of the backend API (no trailing slash).
// Local default: http://localhost:5000
// Production: set VITE_API_URL in Vercel (e.g. https://your-backend.vercel.app)
export const API_BASE_URL = (import.meta.env.VITE_API_URL || 'http://localhost:5000').replace(/\/+$/, '');
