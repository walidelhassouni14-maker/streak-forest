import { db } from './db';

export function getDayResetHour(userSettings) {
  return userSettings?.dayResetHour ?? 0;
}

export function getTodayKey(resetHour = 0) {
  const now = new Date();
  const d = new Date(now);
  if (d.getHours() < resetHour) {
    d.setDate(d.getDate() - 1);
  }
  return d.toISOString().slice(0, 10);
}

export function getStreakState(habit, streak, completedToday, resetHour = 0) {
  if (completedToday) return 'done';
  const now = new Date();
  const hour = now.getHours();
  const isScheduledDay = isHabitDueToday(habit);
  if (!isScheduledDay) return 'done';
  if (hour >= 21) return 'critical';
  if (hour >= 19) return 'risk';
  return 'safe';
}

export function isHabitDueToday(habit) {
  if (habit.frequency === 'daily') return true;
  if (habit.frequency === 'weekly') {
    const dayOfWeek = new Date().getDay();
    return (habit.customDays || [0, 3]).includes(dayOfWeek);
  }
  if (habit.frequency === 'custom') {
    const dayOfWeek = new Date().getDay();
    return (habit.customDays || []).includes(dayOfWeek);
  }
  return true;
}

export async function getCompletionsForDay(habitId, dateKey) {
  const start = new Date(dateKey + 'T00:00:00');
  const end = new Date(dateKey + 'T23:59:59');
  const comps = await db.completions
    .where('habitId').equals(habitId)
    .filter(c => {
      const d = new Date(c.completedAt);
      return d >= start && d <= end;
    })
    .toArray();
  return comps;
}

export async function markHabitComplete(habitId, value = 1, note = '') {
  const todayKey = getTodayKey();
  const existing = await getCompletionsForDay(habitId, todayKey);
  if (existing.length > 0) return existing[0];

  const completion = {
    habitId,
    completedAt: new Date().toISOString(),
    value,
    note,
    isFreezeUsed: false,
    synced: false,
  };
  const id = await db.completions.add(completion);
  await updateStreak(habitId);
  return { ...completion, id };
}

export async function updateStreak(habitId) {
  const streakRecord = await db.streaks.where('habitId').equals(habitId).first();
  const todayKey = getTodayKey();
  const yesterdayKey = getPrevDayKey(todayKey);

  if (!streakRecord) {
    await db.streaks.add({
      habitId,
      currentStreak: 1,
      bestStreak: 1,
      lastCompletedDate: todayKey,
      freezeUsedThisWeek: false,
      freezeWeekResetDate: getWeekStart(),
    });
    return;
  }

  const { lastCompletedDate, currentStreak, bestStreak } = streakRecord;

  if (lastCompletedDate === todayKey) return;

  let newCurrent = currentStreak;
  if (lastCompletedDate === yesterdayKey) {
    newCurrent = currentStreak + 1;
  } else {
    newCurrent = 1;
  }

  await db.streaks.where('habitId').equals(habitId).modify({
    currentStreak: newCurrent,
    bestStreak: Math.max(newCurrent, bestStreak),
    lastCompletedDate: todayKey,
  });
}

export async function checkAndResetStreaks(habits) {
  const todayKey = getTodayKey();
  const dayBeforeYesterday = getPrevDayKey(getPrevDayKey(todayKey));

  for (const habit of habits) {
    const streak = await db.streaks.where('habitId').equals(habit.id).first();
    if (!streak) continue;
    if (streak.lastCompletedDate <= dayBeforeYesterday && streak.currentStreak > 0) {
      await db.streaks.where('habitId').equals(habit.id).modify({ currentStreak: 0 });
    }
  }
}

export function getPrevDayKey(dateKey) {
  const d = new Date(dateKey);
  d.setDate(d.getDate() - 1);
  return d.toISOString().slice(0, 10);
}

export function getWeekStart() {
  const d = new Date();
  const day = d.getDay();
  const diff = (day === 0 ? -6 : 1) - day;
  d.setDate(d.getDate() + diff);
  return d.toISOString().slice(0, 10);
}

export async function useFreezeForHabit(habitId) {
  const streak = await db.streaks.where('habitId').equals(habitId).first();
  if (!streak) return false;

  const weekStart = getWeekStart();
  if (streak.freezeWeekResetDate !== weekStart) {
    await db.streaks.where('habitId').equals(habitId).modify({
      freezeUsedThisWeek: false,
      freezeWeekResetDate: weekStart,
    });
  }

  const fresh = await db.streaks.where('habitId').equals(habitId).first();
  if (fresh.freezeUsedThisWeek) return false;

  const todayKey = getTodayKey();
  await db.streaks.where('habitId').equals(habitId).modify({
    freezeUsedThisWeek: true,
    lastCompletedDate: todayKey,
  });
  return true;
}

export function getMilestoneForStreak(streak) {
  const milestones = [
    { days: 3,   message: "You started. Most never do.", sub: "Three days. That's more than 90% of people who made this same plan." },
    { days: 7,   message: "One week. This is real.", sub: "7 days of showing up. Every single day. That's what discipline looks like." },
    { days: 21,  message: "Three weeks. It's becoming you.", sub: "21 days. The neurons are firing differently now. Keep going." },
    { days: 66,  message: "66 days. Science says this is now a habit.", sub: "You didn't just build a habit. You built a new identity." },
    { days: 100, message: "You are not the same person.", sub: "100 days. You built something most people only dream about." },
  ];
  return milestones.find(m => m.days === streak) || null;
}

export async function getHabitStats(habitId) {
  const completions = await db.completions.where('habitId').equals(habitId).toArray();
  const streak = await db.streaks.where('habitId').equals(habitId).first();
  const habit = await db.habits.get(habitId);
  if (!habit) return null;

  const totalCompletions = completions.length;
  const createdAt = new Date(habit.createdAt);
  const daysSinceCreated = Math.max(1, Math.floor((Date.now() - createdAt) / 86400000));
  const completionRate = Math.round((totalCompletions / daysSinceCreated) * 100);

  const weekdayCounts = [0, 0, 0, 0, 0, 0, 0];
  completions.forEach(c => {
    const d = new Date(c.completedAt);
    weekdayCounts[d.getDay()]++;
  });

  return {
    totalCompletions,
    completionRate: Math.min(100, completionRate),
    currentStreak: streak?.currentStreak || 0,
    bestStreak: streak?.bestStreak || 0,
    weekdayCounts,
    completions,
  };
}

export async function getAllStats(habits) {
  let totalCompletions = 0;
  let bestStreak = 0;
  let currentStreak = 0;

  for (const h of habits) {
    const stats = await getHabitStats(h.id);
    if (!stats) continue;
    totalCompletions += stats.totalCompletions;
    bestStreak = Math.max(bestStreak, stats.bestStreak);
    currentStreak = Math.max(currentStreak, stats.currentStreak);
  }

  return { totalCompletions, bestStreak, currentStreak, totalHabits: habits.length };
}
