import api from './api';
import { mockDb } from '../utils/mockDb';

const isLive = !!import.meta.env.VITE_API_URL;

export const calendarService = {
  getCalendarData: async (userId) => {
    if (isLive) {
      const response = await api.get('', {
        params: { action: 'calendar', userId }
      });
      if (response.data && response.data.success) {
        return response.data;
      }
      throw new Error(response.data?.error || 'Failed to fetch calendar data');
    } else {
      return new Promise((resolve, reject) => {
        setTimeout(() => {
          try {
            resolve(mockDb.getCalendar(userId));
          } catch (e) {
            reject(e);
          }
        }, 400);
      });
    }
  }
};
