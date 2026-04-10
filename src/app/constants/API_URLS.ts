import { environment } from '../../environments/environment';

const BASE = environment.apiBaseUrl.replace(/\/$/, '');

export const API_URLS = {
  products: `${BASE}/products?offset=0&limit=30`,
  productById: (id: number) => `${BASE}/products/${id}`,
  categories: `${BASE}/categories`,

  auth: {
    login: `${BASE}/auth/login`,
    register: `${BASE}/users`,
  },

  productSearch: (title: string) => `${BASE}/products/?title=${title}`
};
