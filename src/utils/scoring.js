// Scoring logic
import { getStorage, setStorage, KEYS } from './storage';

const SKILL_SCORES = {
  Beginner: 100,
  Intermediate: 250,
  Advanced: 500,
  Expert: 1000,
};

export const calculateUserScore = (userId) => {
  const users = getStorage(KEYS.USERS) || [];
  const mockUsers = getStorage(KEYS.MOCK_USERS) || [];
  const allUsers = [...users, ...mockUsers];
  const user = allUsers.find((u) => u.id === userId);
  if (!user) return 0;

  // Skill score
  const skills = (getStorage(KEYS.SKILLS) || {})[userId] || [];
  const skillScore = skills.reduce((sum, sk) => sum + (SKILL_SCORES[sk.level] || 0), 0);

  // Resource score
  const progress = (getStorage(KEYS.PROGRESS) || {})[userId] || {};
  const completedResources = Object.values(progress.completedResources || {}).filter(Boolean).length;
  const resourceScore = completedResources * 50;

  // Streak bonus
  const streakBonus = (user.streak || 0) * 10;

  // Contribution score (mock)
  const contributionScore = user.contributionScore || 0;

  return skillScore + resourceScore + streakBonus + contributionScore;
};

export const updateLeaderboard = () => {
  const users = getStorage(KEYS.USERS) || [];
  const mockUsers = getStorage(KEYS.MOCK_USERS) || [];

  const allEntries = [...users, ...mockUsers].map((user) => ({
    id: user.id,
    name: user.name,
    avatar: user.avatar || user.name?.charAt(0).toUpperCase(),
    role: user.selectedRole || 'Explorer',
    score: user.isMock ? user.score : calculateUserScore(user.id),
    streak: user.streak || 0,
    badges: user.badges || [],
    skillCount: user.isMock
      ? user.skillCount
      : ((getStorage(KEYS.SKILLS) || {})[user.id] || []).length,
    isCurrentUser: !user.isMock,
  }));

  allEntries.sort((a, b) => b.score - a.score);
  const ranked = allEntries.map((e, i) => ({ ...e, rank: i + 1 }));
  setStorage(KEYS.LEADERBOARD, ranked);
  return ranked;
};
