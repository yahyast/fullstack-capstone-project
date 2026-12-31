// Backend URL is configured at build time (for example VITE_BACKEND_URL=http://localhost:3060)
export const API_URL =
  import.meta.env.VITE_BACKEND_URL || "http://localhost:3060";
