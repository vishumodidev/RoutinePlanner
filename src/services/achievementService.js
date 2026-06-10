import api from './api';
import { mockDb } from '../utils/mockDb';

const isLive = !!import.meta.env.VITE_API_URL;

export const achievementService = {
  getAchievements: async (userId) => {
    if (isLive) {
      const response = await api.get('', {
        params: { action: 'achievements', userId }
      });
      if (response.data && response.data.success) {
        return response.data.achievements;
      }
      throw new Error(response.data?.error || 'Failed to fetch achievements');
    } else {
      return new Promise((resolve) => {
        setTimeout(() => {
          resolve(mockDb.getAchievements(userId));
        }, 300);
      });
    }
  }
};
