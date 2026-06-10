import api from './api';
import { mockDb } from '../utils/mockDb';

const isLive = !!import.meta.env.VITE_API_URL;

export const authService = {
  login: async (email, password) => {
    if (isLive) {
      const response = await api.post('', {
        action: 'login',
        email,
        password
      });
      if (response.data && response.data.success) {
        return response.data.user;
      }
      throw new Error(response.data?.error || 'Login failed');
    } else {
      // Mock db implementation
      return new Promise((resolve, reject) => {
        setTimeout(() => {
          try {
            const user = mockDb.login(email, password);
            resolve(user);
          } catch (e) {
            reject(e);
          }
        }, 600); // Add a small latency to feel like an actual api call
      });
    }
  },

  register: async (name, email, password) => {
    if (isLive) {
      const response = await api.post('', {
        action: 'register',
        name,
        email,
        password
      });
      if (response.data && response.data.success) {
        return response.data.user;
      }
      throw new Error(response.data?.error || 'Registration failed');
    } else {
      return new Promise((resolve, reject) => {
        setTimeout(() => {
          try {
            const user = mockDb.register(name, email, password);
            resolve(user);
          } catch (e) {
            reject(e);
          }
        }, 600);
      });
    }
  }
};
