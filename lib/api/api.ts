import axios from "axios";

// In the browser always call our own Next.js API routes on the current origin.
// An absolute NEXT_PUBLIC_API_URL breaks on any other domain (Vercel preview
// deployments, custom domains): the request becomes cross-origin, CORS blocks
// it and axios reports "Network Error".
// On the server there is no origin, so an absolute URL is still needed.
const baseURL =
  typeof window === "undefined"
    ? `${process.env.NEXT_PUBLIC_API_URL}/api`
    : "/api";

export const nextServer = axios.create({
  baseURL,
  withCredentials: true,
});
