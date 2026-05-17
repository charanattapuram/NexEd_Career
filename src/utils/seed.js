import { getStorage, setStorage, KEYS } from './storage';

export const seedMockData = () => {
  const existingMock = getStorage(KEYS.MOCK_USERS);
  if (!existingMock || existingMock.length === 0) {
    const mockUsers = [
      {
        id: 'mock-1',
        name: 'Arjun Mehta',
        avatar: 'A',
        isMock: true,
        selectedRole: 'Full Stack Developer',
        score: 4850,
        streak: 21,
        skillCount: 8,
        badges: ['Streak King', 'Top Performer'],
        contributionScore: 200,
      },
      {
        id: 'mock-2',
        name: 'Priya Sharma',
        avatar: 'P',
        isMock: true,
        selectedRole: 'Data Scientist',
        score: 4320,
        streak: 14,
        skillCount: 7,
        badges: ['Data Wizard'],
        contributionScore: 150,
      },
      {
        id: 'mock-3',
        name: 'Rahul Patel',
        avatar: 'R',
        isMock: true,
        selectedRole: 'DevOps Engineer',
        score: 3780,
        streak: 9,
        skillCount: 6,
        badges: ['Builder'],
        contributionScore: 100,
      },
      {
        id: 'mock-4',
        name: 'Sneha Kulkarni',
        avatar: 'S',
        isMock: true,
        selectedRole: 'UX Designer',
        score: 3100,
        streak: 7,
        skillCount: 5,
        badges: ['Creative Mind'],
        contributionScore: 75,
      },
    ];
    setStorage(KEYS.MOCK_USERS, mockUsers);
  }

  const existingGroups = getStorage(KEYS.GROUPS);
  if (!existingGroups || existingGroups.length === 0) {
    const groups = [
      {
        id: 'grp-1',
        name: 'React Builders',
        topic: 'Frontend Development',
        description: 'A group for aspiring React developers to share projects and resources.',
        members: ['mock-1', 'mock-4'],
        memberCount: 2,
        weeklyGoal: 'Complete 3 React tutorials',
        tags: ['React', 'JavaScript', 'CSS'],
        createdAt: new Date().toISOString(),
      },
      {
        id: 'grp-2',
        name: 'Data Science Hub',
        topic: 'Data & Analytics',
        description: 'For data enthusiasts learning Python, pandas, and machine learning basics.',
        members: ['mock-2'],
        memberCount: 1,
        weeklyGoal: 'Work through 2 Kaggle datasets',
        tags: ['Python', 'Data', 'Statistics'],
        createdAt: new Date().toISOString(),
      },
      {
        id: 'grp-3',
        name: 'Cloud & DevOps Crew',
        topic: 'Cloud Engineering',
        description: 'Studying AWS, Docker, and CI/CD pipelines together.',
        members: ['mock-3'],
        memberCount: 1,
        weeklyGoal: 'Complete AWS Cloud Practitioner module 2',
        tags: ['AWS', 'Docker', 'DevOps'],
        createdAt: new Date().toISOString(),
      },
      {
        id: 'grp-4',
        name: 'UI/UX Design Collective',
        topic: 'Design',
        description: 'Improving our design skills through challenges and critiques.',
        members: ['mock-4'],
        memberCount: 1,
        weeklyGoal: 'Design a mobile app screen in Figma',
        tags: ['Figma', 'UX', 'Design Systems'],
        createdAt: new Date().toISOString(),
      },
    ];
    setStorage(KEYS.GROUPS, groups);
  }
};
