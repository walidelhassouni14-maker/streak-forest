import { quotes } from '../data/quotes';

function getTimeContext() {
  const hour = new Date().getHours();
  if (hour >= 6 && hour < 12) return 'morning_start';
  if (hour >= 12 && hour < 18) return 'afternoon_check';
  return 'evening_push';
}

export function getQuote(context = null) {
  const tag = context || getTimeContext();
  const filtered = quotes.filter(q => q.tags.includes(tag));
  const pool = filtered.length > 0 ? filtered : quotes;
  return pool[Math.floor(Math.random() * pool.length)];
}

export function getDailyQuote() {
  const today = new Date().toISOString().slice(0, 10);
  const seed = today.split('-').reduce((acc, n) => acc + parseInt(n), 0);
  return quotes[seed % quotes.length];
}

export function getMilestoneQuote() {
  return getQuote('milestone_reached');
}

export function getFailureQuote() {
  return getQuote('after_failure');
}

export function getRecoveryQuote() {
  return getQuote('comeback');
}

export function getAtRiskQuote() {
  return getQuote('streak_at_risk');
}

export default getQuote;
