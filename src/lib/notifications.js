export async function requestNotificationPermission() {
  if (!('Notification' in window)) return false;
  if (Notification.permission === 'granted') return true;
  const result = await Notification.requestPermission();
  return result === 'granted';
}

export function scheduleHabitReminder(habit) {
  if (!habit.reminderTime || Notification.permission !== 'granted') return;
  const [h, m] = habit.reminderTime.split(':').map(Number);
  const now = new Date();
  const next = new Date(now);
  next.setHours(h, m, 0, 0);
  if (next <= now) next.setDate(next.getDate() + 1);
  const delay = next.getTime() - now.getTime();
  setTimeout(() => {
    sendLocalNotification(
      `Time for: ${habit.icon} ${habit.name}`,
      'Your habit reminder is here. Show up.',
    );
  }, delay);
}

export function sendLocalNotification(title, body, icon = '/icons/icon-192.png') {
  if (Notification.permission !== 'granted') return;
  const n = new Notification(title, { body, icon, badge: icon });
  setTimeout(() => n.close(), 8000);
}

export function sendAtRiskNotification(habitName) {
  sendLocalNotification(
    `⚠️ Streak at risk: ${habitName}`,
    "It's not about how hard you hit. It's about how hard you can get hit and keep moving forward.",
  );
}

export function sendCriticalNotification(habitName) {
  sendLocalNotification(
    `🔴 Critical: ${habitName}`,
    "Do it afraid. Do it tired. Do it anyway.",
  );
}
