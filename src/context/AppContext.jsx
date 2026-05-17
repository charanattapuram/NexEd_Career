import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { getStorage, setStorage, KEYS } from '../utils/storage';
import { updateLeaderboard, calculateUserScore } from '../utils/scoring';
import { useAuth } from './AuthContext';

const AppContext = createContext(null);

export const AppProvider = ({ children }) => {
  const { currentUser, updateUser } = useAuth();
  const [skills, setSkills] = useState([]);
  const [progress, setProgress] = useState({});
  const [notifications, setNotifications] = useState([]);
  const [leaderboard, setLeaderboard] = useState([]);

  const userId = currentUser?.id;

  useEffect(() => {
    if (!userId) return;
    const allSkills = getStorage(KEYS.SKILLS) || {};
    setSkills(allSkills[userId] || []);
    const allProgress = getStorage(KEYS.PROGRESS) || {};
    setProgress(allProgress[userId] || { completedResources: {}, completedPhases: {} });
    setNotifications(getStorage(KEYS.NOTIFICATIONS) || []);
    setLeaderboard(updateLeaderboard());
  }, [userId]);

  const saveSkills = useCallback((newSkills) => {
    const allSkills = getStorage(KEYS.SKILLS) || {};
    allSkills[userId] = newSkills;
    setStorage(KEYS.SKILLS, allSkills);
    setSkills(newSkills);
    setLeaderboard(updateLeaderboard());
  }, [userId]);

  const addSkill = useCallback((skill) => {
    const newSkills = [...skills, { ...skill, id: `sk-${Date.now()}`, addedAt: new Date().toISOString() }];
    saveSkills(newSkills);
  }, [skills, saveSkills]);

  const editSkill = useCallback((id, updates) => {
    const newSkills = skills.map((s) => s.id === id ? { ...s, ...updates } : s);
    saveSkills(newSkills);
  }, [skills, saveSkills]);

  const deleteSkill = useCallback((id) => {
    const newSkills = skills.filter((s) => s.id !== id);
    saveSkills(newSkills);
  }, [skills, saveSkills]);

  const checkAndAwardBadges = useCallback((userProgress) => {
    if (!currentUser) return;
    const completed = Object.values(userProgress.completedResources || {}).filter(Boolean).length;
    const newBadges = [...(currentUser.badges || [])];
    if (completed >= 1 && !newBadges.includes('First Step')) newBadges.push('First Step');
    if (completed >= 5 && !newBadges.includes('Resource Hunter')) newBadges.push('Resource Hunter');
    if (completed >= 10 && !newBadges.includes('Achiever')) newBadges.push('Achiever');
    if ((currentUser.streak || 0) >= 7 && !newBadges.includes('7 Day Streak')) newBadges.push('7 Day Streak');
    if (skills.length >= 5 && !newBadges.includes('Skill Collector')) newBadges.push('Skill Collector');
    if (JSON.stringify(newBadges) !== JSON.stringify(currentUser.badges)) {
      updateUser({ badges: newBadges });
    }
  }, [currentUser, skills, updateUser]);

  const markResourceComplete = useCallback((resourceId) => {
    const allProgress = getStorage(KEYS.PROGRESS) || {};
    const userProgress = allProgress[userId] || { completedResources: {}, completedPhases: {} };
    userProgress.completedResources = { ...userProgress.completedResources, [resourceId]: true };
    allProgress[userId] = userProgress;
    setStorage(KEYS.PROGRESS, allProgress);
    setProgress(userProgress);

    updateUser({ learningHours: (currentUser?.learningHours || 0) + 2 });
    setLeaderboard(updateLeaderboard());
    checkAndAwardBadges(userProgress);
    return userProgress;
  }, [userId, currentUser, updateUser, checkAndAwardBadges]);

  const unmarkResourceComplete = useCallback((resourceId) => {
    const allProgress = getStorage(KEYS.PROGRESS) || {};
    const userProgress = allProgress[userId] || { completedResources: {}, completedPhases: {} };
    userProgress.completedResources = { ...userProgress.completedResources, [resourceId]: false };
    allProgress[userId] = userProgress;
    setStorage(KEYS.PROGRESS, allProgress);
    setProgress(userProgress);
    setLeaderboard(updateLeaderboard());
  }, [userId]);

  const addNotification = useCallback((msg) => {
    const newNotif = { id: Date.now(), message: msg, read: false, createdAt: new Date().toISOString() };
    const updated = [newNotif, ...(getStorage(KEYS.NOTIFICATIONS) || [])].slice(0, 20);
    setStorage(KEYS.NOTIFICATIONS, updated);
    setNotifications(updated);
  }, []);

  const markAllNotificationsRead = useCallback(() => {
    const updated = notifications.map((n) => ({ ...n, read: true }));
    setStorage(KEYS.NOTIFICATIONS, updated);
    setNotifications(updated);
  }, [notifications]);

  const careerScore = userId ? calculateUserScore(userId) : 0;
  const completedCount = Object.values(progress.completedResources || {}).filter(Boolean).length;

  return (
    <AppContext.Provider value={{
      skills, addSkill, editSkill, deleteSkill,
      progress, markResourceComplete, unmarkResourceComplete,
      notifications, addNotification, markAllNotificationsRead,
      leaderboard, setLeaderboard,
      careerScore, completedCount,
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
};
