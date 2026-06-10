import api from './api';
import { mockDb } from '../utils/mockDb';

const isLive = !!import.meta.env.VITE_API_URL;

export const habitService = {
  getHabits: async (userId) => {
    if (isLive) {
      const response = await api.get('', {
        params: { action: 'habits', userId }
      });
      if (response.data && response.data.success) {
        return response.data.habits;
      }
      throw new Error(response.data?.error || 'Failed to fetch habits');
    } else {
      return new Promise((resolve) => {
        setTimeout(() => {
          resolve(mockDb.getHabits(userId));
        }, 300);
      });
    }
  },

  createHabit: async (userId, habitName, description, category, xpReward) => {
    if (isLive) {
      const response = await api.post('', {
        action: 'createHabit',
        userId,
        habitName,
        description,
        category,
        xpReward: Number(xpReward)
      });
      if (response.data && response.data.success) {
        return response.data.habit;
      }
      throw new Error(response.data?.error || 'Failed to create habit');
    } else {
      return new Promise((resolve) => {
        setTimeout(() => {
          resolve(mockDb.createHabit(userId, habitName, description, category, xpReward));
        }, 300);
      });
    }
  },

  updateHabit: async (habitId, userId, habitName, description, category, xpReward, status) => {
    if (isLive) {
      const response = await api.post('', {
        action: 'updateHabit',
        habitId,
        userId,
        habitName,
        description,
        category,
        xpReward: Number(xpReward),
        status
      });
      if (response.data && response.data.success) {
        return response.data.habit;
      }
      throw new Error(response.data?.error || 'Failed to update habit');
    } else {
      return new Promise((resolve) => {
        setTimeout(() => {
          resolve(mockDb.updateHabit(habitId, userId, habitName, description, category, xpReward, status));
        }, 300);
      });
    }
  },

  deleteHabit: async (habitId, userId) => {
    if (isLive) {
      const response = await api.post('', {
        action: 'deleteHabit',
        habitId,
        userId
      });
      if (response.data && response.data.success) {
        return true;
      }
      throw new Error(response.data?.error || 'Failed to delete habit');
    } else {
      return new Promise((resolve) => {
        setTimeout(() => {
          resolve(mockDb.deleteHabit(habitId, userId));
        }, 300);
      });
    }
  },

  logHabit: async (userId, habitId, date, completed) => {
    if (isLive) {
      const response = await api.post('', {
        action: 'habitLog',
        userId,
        habitId,
        date,
        completed
      });
      if (response.data && response.data.success) {
        return response.data;
      }
      throw new Error(response.data?.error || 'Failed to log habit');
    } else {
      return new Promise((resolve, reject) => {
        setTimeout(() => {
          try {
            resolve(mockDb.logHabit(userId, habitId, date, completed));
          } catch (e) {
            reject(e);
          }
        }, 300);
      });
    }
  }
};
