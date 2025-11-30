// src/store/authStore.js
import { create } from 'zustand';
import api from '../api/api'; // Assuming this Axios instance is configured
import { jwtDecode } from 'jwt-decode'; // npm install jwt-decode

const useAuthStore = create((set, get) => ({
  token: localStorage.getItem('token') || null,
  user: null, // Stores { id, name, role }

  // Initialize user from token on load
  initialize: () => {
    const token = get().token;
    if (token) {
      try {
        const decoded = jwtDecode(token);
        set({ user: decoded });
        // Set the default Authorization header for the API instance
        api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
      } catch (e) {
        // Token expired or invalid
        get().logout();
      }
    }
  },

  login: async (email, password) => {
    try {
      const res = await api.post("/auth/login", { email, password });
      const { token, user } = res.data;
      
      const decoded = jwtDecode(token);
      
      localStorage.setItem('token', token);
      set({ token, user: decoded });
      
      // Update API header
      api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
      
      return { success: true, user: decoded };
    } catch (error) {
      throw error;
    }
  },

  register: async (form) => {
    // You might want to handle registration differently (e.g., auto-login or not)
    await api.post("/auth/register", form);
  },

  logout: () => {
    localStorage.removeItem('token');
    delete api.defaults.headers.common['Authorization'];
    set({ token: null, user: null });
    window.location.href = "/"; // Redirect to login page
  },
}));

// Run initialization once on load
useAuthStore.getState().initialize();

export { useAuthStore };