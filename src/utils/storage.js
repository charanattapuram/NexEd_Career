// Storage helpers
export const getStorage = (key) => {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : null;
  } catch {
    return null;
  }
};

export const setStorage = (key, data) => {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch (e) {
    console.error('Storage error:', e);
  }
};

export const removeStorage = (key) => {
  try {
    localStorage.removeItem(key);
  } catch (e) {
    console.error('Storage remove error:', e);
  }
};

export const KEYS = {
  USERS: 'nexed_users',
  CURRENT_USER: 'nexed_currentUser',
  SKILLS: 'nexed_skills',
  PROGRESS: 'nexed_progress',
  RESOURCES: 'nexed_resources',
  GROUPS: 'nexed_groups',
  NOTIFICATIONS: 'nexed_notifications',
  LEADERBOARD: 'nexed_leaderboard',
  MOCK_USERS: 'nexed_mockUsers',
};
