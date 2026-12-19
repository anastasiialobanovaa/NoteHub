import axios from 'axios';

// Backend (notehub-api) that the Next.js API routes talk to.
// BACKEND_URL is read on the server only, so it never reaches the browser.
export const api = axios.create({
  baseURL: process.env.BACKEND_URL ?? 'https://notehub-api-2emz.onrender.com',
  withCredentials: true,
});
