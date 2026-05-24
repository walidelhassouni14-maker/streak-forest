import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useHabitsStore } from '../store/habitsStore';
import { useUserStore } from '../store/userStore';
import { useUIStore } from '../store/uiStore';
import { HabitCard } from '../components/habits/HabitCard';
import { FlipClock } from '../components/widgets/FlipClock';
import { WeatherWidget } from '../components/widgets/WeatherWidget';
import { CompletionRing } from '../components/widgets/CompletionRing';
import { QuoteCard } from '../components/widgets/QuoteCard';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';

function getGreeting(name) {
  const h = new Date().getHours();
  const prefix = h < 12 ? 'Good morning' : h < 18 ? 'Good afternoon' : 'Good evening';
  return `${prefix}, ${name || 'friend'}.`;
}

function EmptyState({ onAdd }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
      style={{ textAlign: 'center', padding: '48px 24px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 20 }}
    >
      <div style={{ fontSize: 72 }}>🌱</div>
      <div>
        <h3 style={{ fontSize: 20, fontWeight: 700, color: 'var(--text-primary)', margin: '0 0 8px' }}>No habits yet.</h3>
        <p style={{ fontSize: 14, color: 'var(--text-secondary)', margin: '0 0 24px', lineHeight: 1.6 }}>
          "The first step is always the hardest."
        </p>
        <Button size="lg" onClick={onAdd}>Add your first habit</Button>
      </div>
    </motion.div>
  );
}

export function Today() {
  const { habits, completedToday, loading, loadHabits } = useHabitsStore();
  const { user } = useUserStore();
  const { openHabitForm } = useUIStore();

  useEffect(() => { loadHabits(); }, []);

  const totalHabits = habits.length;
  const doneCount = Object.values(completedToday).filter(Boolean).length;
  const pct = totalHabits > 0 ? Math.round((doneCount / totalHabits) * 100) : 0;

  const activeHabits = habits.filter(h => !h.isArchived);

  return (
    <div style={{ padding: '20px 20px 100px', maxWidth: 720, margin: '0 auto' }}>
      {/* Widget bar */}
      <div className="scroll-row" style={{ marginBottom: 20 }}>
        <Card style={{ padding: '20px 24px', flexShrink: 0 }}>
          <FlipClock />
        </Card>
        <Card style={{ padding: '20px 24px', flexShrink: 0 }}>
          <WeatherWidget />
        </Card>
        <Card style={{ padding: '20px 24px', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <CompletionRing percent={pct} size={90} />
        </Card>
      </div>

      {/* Greeting */}
      <div style={{ marginBottom: 20 }}>
        <h2 style={{ fontSize: 22, fontWeight: 700, color: 'var(--text-primary)', margin: '0 0 12px' }}>
          {getGreeting(user?.name)}
        </h2>
        <QuoteCard />
      </div>

      {/* Habits */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {loading ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {[1,2,3].map(i => (
              <div key={i} style={{ height: 80, borderRadius: 16, background: 'var(--card)', animation: 'pulse 1.5s infinite' }} />
            ))}
          </div>
        ) : activeHabits.length === 0 ? (
          <EmptyState onAdd={openHabitForm} />
        ) : (
          <AnimatePresence>
            {activeHabits.map((h, i) => (
              <motion.div key={h.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
                <HabitCard habit={h} />
              </motion.div>
            ))}
          </AnimatePresence>
        )}
      </div>

      {activeHabits.length > 0 && (
        <div style={{ textAlign: 'center', marginTop: 24 }}>
          <button
            onClick={openHabitForm}
            style={{ background: 'none', border: 'none', color: 'var(--primary)', fontSize: 14, fontWeight: 600, cursor: 'pointer' }}
          >
            + Add habit
          </button>
        </div>
      )}
    </div>
  );
}

export default Today;
