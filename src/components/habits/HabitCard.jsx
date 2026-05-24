import { motion, AnimatePresence } from 'framer-motion';
import { Check, Flame } from 'lucide-react';
import { useHabitsStore } from '../../store/habitsStore';
import { useUIStore } from '../../store/uiStore';
import { getStreakState, getMilestoneForStreak } from '../../lib/streakEngine';
import { HabitIcon } from '../ui/HabitIcon';
import { useState } from 'react';

const stateStyles = {
  done:     { className: 'streak-done',     badge: null },
  safe:     { className: 'streak-safe',     badge: null },
  risk:     { className: 'streak-risk',     badge: 'At Risk' },
  critical: { className: 'streak-critical', badge: 'Critical' },
};

export function HabitCard({ habit }) {
  const { completedToday, streaks, completeHabit } = useHabitsStore();
  const { triggerMilestone, setSelectedHabit } = useUIStore();
  const [flashing, setFlashing] = useState(false);

  const done = completedToday[habit.id];
  const streak = streaks[habit.id];
  const state = getStreakState(habit, streak, done);
  const style = stateStyles[state] || stateStyles.safe;

  const handleComplete = async (e) => {
    e.stopPropagation();
    if (done) return;
    if (navigator.vibrate) navigator.vibrate(50);
    setFlashing(true);
    await completeHabit(habit.id);
    setTimeout(() => setFlashing(false), 600);
    const milestoneData = getMilestoneForStreak((streak?.currentStreak || 0) + 1);
    if (milestoneData) triggerMilestone(milestoneData);
  };

  const badgeColor = state === 'critical' ? 'var(--danger)' : 'var(--warning)';

  return (
    <motion.div
      layout
      className={`card card-hover ${style.className}`}
      style={{ padding: '16px 18px', cursor: 'pointer', position: 'relative', overflow: 'hidden' }}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      onClick={() => setSelectedHabit(habit)}
    >
      <AnimatePresence>
        {flashing && (
          <motion.div
            key="flash"
            initial={{ opacity: 0.4 }} animate={{ opacity: 0 }} exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            style={{ position: 'absolute', inset: 0, background: 'rgba(34,197,94,0.15)', pointerEvents: 'none', borderRadius: 'var(--card-radius)' }}
          />
        )}
      </AnimatePresence>

      <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
        {/* Icon */}
        <div style={{
          width: 42, height: 42, borderRadius: 10, flexShrink: 0,
          background: `${habit.color}18`,
          border: `1px solid ${habit.color}30`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: habit.color,
        }}>
          <HabitIcon name={habit.icon} size={18} color={habit.color} />
        </div>

        {/* Info */}
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 3 }}>
            <span style={{ fontWeight: 600, fontSize: 14, color: 'var(--text-primary)' }}>
              {habit.name}
            </span>
            {style.badge && (
              <span style={{
                fontSize: 10, fontWeight: 600, padding: '1px 6px', borderRadius: 4,
                background: `${badgeColor}18`, color: badgeColor, letterSpacing: 0.3,
              }}>
                {style.badge}
              </span>
            )}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>
              {habit.frequency === 'daily' ? 'Daily' : habit.frequency === 'weekly' ? 'Weekly' : 'Custom'}
            </span>
            {streak?.currentStreak > 0 && (
              <span style={{ display: 'flex', alignItems: 'center', gap: 3, fontSize: 12, color: done ? 'var(--success)' : 'var(--text-secondary)' }}>
                <Flame size={11} strokeWidth={2} />
                {streak.currentStreak}d
              </span>
            )}
          </div>
        </div>

        {/* Complete button */}
        <motion.button
          onClick={handleComplete}
          whileTap={done ? {} : { scale: 0.93 }}
          style={{
            width: 36, height: 36, borderRadius: 18, flexShrink: 0,
            background: done ? 'var(--primary)' : 'transparent',
            border: `1.5px solid ${done ? 'var(--primary)' : 'var(--card-border)'}`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            cursor: done ? 'default' : 'pointer',
            transition: 'all 0.25s',
          }}
        >
          <Check size={16} color={done ? '#fff' : 'var(--text-muted)'} strokeWidth={2.5} />
        </motion.button>
      </div>
    </motion.div>
  );
}

export default HabitCard;
