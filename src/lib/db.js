import Dexie from 'dexie';

export const db = new Dexie('StreakForestDB');

db.version(1).stores({
  habits:      '++id, userId, name, isActive, isArchived, createdAt',
  completions: '++id, habitId, userId, completedAt',
  streaks:     '++id, &habitId, currentStreak, bestStreak, lastCompletedDate',
  user:        '++id, email, name',
  syncQueue:   '++id, table, recordId, action, data, createdAt',
});

export default db;
