import { Api } from './api';

// Create a pre-configured API client for the frontend
const api = new Api({ baseURL: import.meta.env.VITE_API_URL ?? '' });

// Use cookies for auth (httpOnly cookie set by backend)
api.instance.defaults.withCredentials = true;

export { api };
