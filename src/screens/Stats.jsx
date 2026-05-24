import { useEffect, useState } from 'react';
import { CheckCircle, Flame, Zap, Layers } from 'lucide-react';
import { useHabitsStore } from '../store/habitsStore';
import { useStreakStore } from '../store/streakStore';
import { getHabitStats } from '../lib/streakEngine';
import { StatsCard } from '../components/stats/StatsCard';
import { WeeklyChart } from '../components/stats/WeeklyChart';
import { WeekdayBar } from '../components/stats/WeekdayBar';
import { HabitIcon } from '../components/ui/HabitIcon';
import { Card } from '../components/ui/Card';

export function Stats() {
  const { habits } = useHabitsStore();
  const { loadGlobalStats, globalStats } = useStreakStore();
  const [habitDetails, setHabitDetails] = useState([]);

  useEffect(() => {
    if (habits.length) {
      loadGlobalStats(habits);
      Promise.all(habits.map(h => getHabitStats(h.id).then(s => ({ ...s, habit: h }))))
        .then(setHabitDetails);
    }
  }, [habits]);

  return (
    <div style={{ padding: '20px 20px 100px', maxWidth: 720, margin: '0 auto' }}>
      <h2 style={{ fontSize: 22, fontWeight: 700, color: 'var(--text-primary)', margin: '0 0 20px' }}>Stats</h2>

      {/* Global stats */}
      {globalStats && (
        <div className="scroll-row" style={{ marginBottom: 24 }}>
          <StatsCard label="Completions" value={globalStats.totalCompletions} color="var(--success)" icon={<CheckCircle size={18} strokeWidth={1.8} />} />
          <StatsCard label="Best Streak" value={`${globalStats.bestStreak}d`} color="var(--warning)" icon={<Flame size={18} strokeWidth={1.8} />} />
          <StatsCard label="Current" value={`${globalStats.currentStreak}d`} color="var(--primary)" icon={<Zap size={18} strokeWidth={1.8} />} />
          <StatsCard label="Habits" value={globalStats.totalHabits} icon={<Layers size={18} strokeWidth={1.8} />} />
        </div>
      )}

      {/* Weekly bar chart */}
      <Card style={{ padding: '20px 24px', marginBottom: 20 }}>
        <h3 style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-muted)', margin: '0 0 16px', letterSpacing: 1, textTransform: 'uppercase' }}>
          Last 7 Days
        </h3>
        <WeeklyChart />
      </Card>

      {/* Per-habit stats */}
      {habitDetails.map(({ habit, currentStreak, bestStreak, totalCompletions, completionRate, weekdayCounts }) => (
        <Card key={habit.id} style={{ padding: '20px 24px', marginBottom: 16 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
            <div style={{
              width: 40, height: 40, borderRadius: 10, flexShrink: 0,
              background: `${habit.color}18`, border: `1px solid ${habit.color}28`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <HabitIcon name={habit.icon} size={18} color={habit.color} strokeWidth={1.8} />
            </div>
            <div>
              <div style={{ fontWeight: 600, fontSize: 15, color: 'var(--text-primary)' }}>{habit.name}</div>
              <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2, display: 'flex', alignItems: 'center', gap: 4 }}>
                <Flame size={11} strokeWidth={2} /> {currentStreak} day streak · {completionRate}% rate
              </div>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12, marginBottom: 16 }}>
            {[
              { l: 'Current', v: `${currentStreak}d`, c: 'var(--success)' },
              { l: 'Best', v: `${bestStreak}d`, c: 'var(--warning)' },
              { l: 'Total', v: totalCompletions, c: 'var(--primary)' },
            ].map(({ l, v, c }) => (
              <div key={l} style={{ textAlign: 'center', padding: '10px', background: 'var(--bg)', borderRadius: 10 }}>
                <div className="flip-digit" style={{ fontSize: 20, color: c }}>{v}</div>
                <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 3 }}>{l}</div>
              </div>
            ))}
          </div>

          <div>
            <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 8, fontWeight: 600 }}>By weekday</div>
            <WeekdayBar counts={weekdayCounts || [0,0,0,0,0,0,0]} />
          </div>

          {habit.whyText && (
            <div style={{ marginTop: 14, padding: '12px 14px', borderLeft: '2px solid var(--primary)', background: 'rgba(74,158,92,0.06)', borderRadius: '0 8px 8px 0' }}>
              <p style={{ margin: 0, fontSize: 12, fontStyle: 'italic', color: 'var(--text-secondary)' }}>"{habit.whyText}"</p>
            </div>
          )}
        </Card>
      ))}

      {habits.length === 0 && (
        <div style={{ textAlign: 'center', padding: 40, color: 'var(--text-muted)' }}>
          <div style={{ fontSize: 48 }}>📊</div>
          <p>Add habits to see your stats here.</p>
        </div>
      )}
    </div>
  );
}

export default Stats;
