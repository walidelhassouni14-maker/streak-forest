import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Edit3, Trash2, Archive, Flame } from 'lucide-react';
import { HabitIcon } from '../ui/HabitIcon';
import { useUIStore } from '../../store/uiStore';
import { useHabitsStore } from '../../store/habitsStore';
import { useStreakStore } from '../../store/streakStore';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';
import { db } from '../../lib/db';
import { getTodayKey } from '../../lib/streakEngine';

function MiniHeatmap({ habitId }) {
  const [cells, setCells] = useState([]);

  useEffect(() => {
    (async () => {
      const days = 30;
      const today = new Date();
      const results = [];
      for (let i = days - 1; i >= 0; i--) {
        const d = new Date(today);
        d.setDate(d.getDate() - i);
        const key = d.toISOString().slice(0, 10);
        const start = new Date(key + 'T00:00:00');
        const end = new Date(key + 'T23:59:59');
        const comps = await db.completions.where('habitId').equals(habitId)
          .filter(c => { const dt = new Date(c.completedAt); return dt >= start && dt <= end; })
          .count();
        results.push({ key, done: comps > 0 });
      }
      setCells(results);
    })();
  }, [habitId]);

  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
      {cells.map(c => (
        <div
          key={c.key}
          title={c.key}
          style={{
            width: 18, height: 18, borderRadius: 4,
            background: c.done ? 'var(--success)' : 'var(--card-border)',
          }}
        />
      ))}
    </div>
  );
}

export function HabitDetail() {
  const { selectedHabit, setSelectedHabit, openHabitForm } = useUIStore();
  const { deleteHabit, archiveHabit } = useHabitsStore();
  const { loadHabitStats, habitStats } = useStreakStore();
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [recentComps, setRecentComps] = useState([]);

  useEffect(() => {
    if (!selectedHabit) return;
    loadHabitStats(selectedHabit.id);
    db.completions.where('habitId').equals(selectedHabit.id)
      .reverse().limit(20).toArray().then(setRecentComps);
  }, [selectedHabit]);

  const stats = selectedHabit ? habitStats[selectedHabit.id] : null;

  const handleDelete = async () => {
    await deleteHabit(selectedHabit.id);
    setSelectedHabit(null);
  };

  const handleArchive = async () => {
    await archiveHabit(selectedHabit.id);
    setSelectedHabit(null);
  };

  return (
    <AnimatePresence>
      {selectedHabit && (
        <>
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setSelectedHabit(null)}
            style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)', zIndex: 200 }}
          />
          <motion.div
            key="detail"
            initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 280 }}
            style={{
              position: 'fixed', top: 0, right: 0, bottom: 0, width: '100%', maxWidth: 420,
              background: 'var(--card)', borderLeft: '1px solid var(--card-border)',
              overflowY: 'auto', zIndex: 201, padding: 24,
            }}
          >
            {/* Close */}
            <button onClick={() => setSelectedHabit(null)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-secondary)', marginBottom: 20 }}>
              <X size={22} />
            </button>

            {/* Header */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 24 }}>
              <div style={{
                width: 52, height: 52, borderRadius: 14, flexShrink: 0,
                background: `${selectedHabit.color}18`,
                border: `1px solid ${selectedHabit.color}28`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: selectedHabit.color,
              }}>
                <HabitIcon name={selectedHabit.icon} size={22} color={selectedHabit.color} strokeWidth={1.8} />
              </div>
              <div>
                <h2 style={{ margin: '0 0 4px', fontSize: 18, fontWeight: 700, letterSpacing: -0.2 }}>{selectedHabit.name}</h2>
                <span style={{
                  fontSize: 11, fontWeight: 600, padding: '2px 7px', borderRadius: 5,
                  background: selectedHabit.difficulty === 'hard' ? 'rgba(220,38,38,0.15)'
                    : selectedHabit.difficulty === 'medium' ? 'rgba(217,119,6,0.15)' : 'rgba(34,197,94,0.15)',
                  color: selectedHabit.difficulty === 'hard' ? 'var(--danger)'
                    : selectedHabit.difficulty === 'medium' ? 'var(--warning)' : 'var(--success)',
                  textTransform: 'uppercase', letterSpacing: 0.5,
                }}>
                  {selectedHabit.difficulty}
                </span>
              </div>
            </div>

            {/* Streak */}
            {stats && (
              <div style={{ display: 'flex', gap: 12, marginBottom: 24 }}>
                <Card style={{ flex: 1, padding: '16px', textAlign: 'center' }}>
                  <div className="flip-digit" style={{ fontSize: 28, color: 'var(--success)' }}>{stats.currentStreak}</div>
                  <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 4 }}>Current</div>
                </Card>
                <Card style={{ flex: 1, padding: '16px', textAlign: 'center' }}>
                  <div className="flip-digit" style={{ fontSize: 28, color: 'var(--primary)' }}>{stats.bestStreak}</div>
                  <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 4 }}>Best</div>
                </Card>
                <Card style={{ flex: 1, padding: '16px', textAlign: 'center' }}>
                  <div className="flip-digit" style={{ fontSize: 28, color: 'var(--text-primary)' }}>{stats.completionRate}%</div>
                  <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 4 }}>Rate</div>
                </Card>
              </div>
            )}

            {/* Why */}
            {selectedHabit.whyText && (
              <Card style={{ padding: '16px', borderLeft: '3px solid var(--primary)', marginBottom: 24 }}>
                <p style={{ margin: 0, fontSize: 13, fontStyle: 'italic', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                  "{selectedHabit.whyText}"
                </p>
              </Card>
            )}

            {/* Mini heatmap */}
            <div style={{ marginBottom: 24 }}>
              <h3 style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-muted)', marginBottom: 12, letterSpacing: 1, textTransform: 'uppercase' }}>Last 30 days</h3>
              <MiniHeatmap habitId={selectedHabit.id} />
            </div>

            {/* Recent completions */}
            {recentComps.length > 0 && (
              <div style={{ marginBottom: 24 }}>
                <h3 style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-muted)', marginBottom: 12, letterSpacing: 1, textTransform: 'uppercase' }}>Recent</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {recentComps.slice(0, 7).map(c => (
                    <div key={c.id} style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                      <div style={{ width: 6, height: 6, borderRadius: 3, background: 'var(--success)', flexShrink: 0 }} />
                      <span style={{ fontSize: 13, color: 'var(--text-secondary)' }}>
                        {new Date(c.completedAt).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}
                      </span>
                      {c.note && <span style={{ fontSize: 12, color: 'var(--text-muted)', marginLeft: 'auto' }}>{c.note}</span>}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Actions */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <Button variant="ghost" onClick={() => { openHabitForm(selectedHabit); setSelectedHabit(null); }} fullWidth>
                <Edit3 size={15} style={{ marginRight: 6, verticalAlign: 'middle' }} />Edit Habit
              </Button>
              <Button variant="ghost" onClick={handleArchive} fullWidth>
                <Archive size={15} style={{ marginRight: 6, verticalAlign: 'middle' }} />Archive
              </Button>
              {!confirmDelete ? (
                <Button variant="ghost" onClick={() => setConfirmDelete(true)} fullWidth>
                  <Trash2 size={15} style={{ marginRight: 6, verticalAlign: 'middle', color: 'var(--danger)' }} />
                  <span style={{ color: 'var(--danger)' }}>Delete Habit</span>
                </Button>
              ) : (
                <div style={{ display: 'flex', gap: 10 }}>
                  <Button variant="ghost" onClick={() => setConfirmDelete(false)} fullWidth>Cancel</Button>
                  <Button variant="danger" onClick={handleDelete} fullWidth>Yes, delete</Button>
                </div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

export default HabitDetail;
