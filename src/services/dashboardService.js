import api from './api';
import { mockDb } from '../utils/mockDb';

const isLive = !!import.meta.env.VITE_API_URL;

export const dashboardService = {
  getDashboardData: async (userId) => {
    if (isLive) {
      const response = await api.get('', {
        params: { action: 'dashboard', userId }
      });
      if (response.data && response.data.success) {
        return response.data;
      }
      throw new Error(response.data?.error || 'Failed to fetch dashboard data');
    } else {
      return new Promise((resolve, reject) => {
        setTimeout(() => {
          try {
            resolve(mockDb.getDashboard(userId));
          } catch (e) {
            reject(e);
          }
        }, 400);
      });
    }
  }
};
