import api from './api';
import { mockDb } from '../utils/mockDb';

const isLive = !!import.meta.env.VITE_API_URL;

export const analyticsService = {
  getAnalyticsData: async (userId) => {
    if (isLive) {
      const response = await api.get('', {
        params: { action: 'analytics', userId }
      });
      if (response.data && response.data.success) {
        return response.data;
      }
      throw new Error(response.data?.error || 'Failed to fetch analytics data');
    } else {
      return new Promise((resolve, reject) => {
        setTimeout(() => {
          try {
            resolve(mockDb.getAnalytics(userId));
          } catch (e) {
            reject(e);
          }
        }, 400);
      });
    }
  }
};
