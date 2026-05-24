import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useUserStore } from './store/userStore';
import { useUIStore } from './store/uiStore';
import { useHabitsStore } from './store/habitsStore';

import { OnboardingFlow } from './components/onboarding/OnboardingFlow';
import { BottomNav } from './components/ui/BottomNav';
import { Sidebar } from './components/ui/Sidebar';
import { HabitForm } from './components/habits/HabitForm';
import { HabitDetail } from './components/habits/HabitDetail';
import { MilestoneModal } from './components/streaks/MilestoneModal';
import { RecoveryScreen } from './components/streaks/RecoveryScreen';

import { lazy, Suspense } from 'react';
const Today = lazy(() => import('./screens/Today').then(m => ({ default: m.Today })));
const Stats = lazy(() => import('./screens/Stats').then(m => ({ default: m.Stats })));
const Calendar = lazy(() => import('./screens/Calendar').then(m => ({ default: m.Calendar })));
const Settings = lazy(() => import('./screens/Settings').then(m => ({ default: m.Settings })));

import { checkAndResetStreaks } from './lib/streakEngine';
import { setupOnlineListener } from './lib/syncEngine';

const SCREEN_MAP = { today: Today, stats: Stats, calendar: Calendar, settings: Settings };

function useDesktop() {
  const [isDesktop, setIsDesktop] = useState(
    typeof window !== 'undefined' && window.matchMedia('(min-width: 768px)').matches
  );
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)');
    const handler = (e) => setIsDesktop(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);
  return isDesktop;
}

export default function App() {
  const { onboardingComplete, user } = useUserStore();
  const { activeTab } = useUIStore();
  const { habits, loadHabits } = useHabitsStore();
  const isDesktop = useDesktop();

  useEffect(() => {
    loadHabits();
    setupOnlineListener(user?.id);
  }, []);

  useEffect(() => {
    if (habits.length > 0) checkAndResetStreaks(habits);
  }, [habits]);

  if (!onboardingComplete) {
    return (
      <div style={{ position: 'relative', minHeight: '100svh' }}>
        <div className="forest-bg" />
        <OnboardingFlow />
      </div>
    );
  }

  const Screen = SCREEN_MAP[activeTab] || Today;

  return (
    <div style={{ position: 'relative', minHeight: '100svh' }}>
      {/* Background */}
      <div className="forest-bg" />

      {/* Desktop sidebar */}
      {isDesktop && (
        <div style={{ position: 'fixed', left: 0, top: 0, bottom: 0, zIndex: 100 }}>
          <Sidebar />
        </div>
      )}

      {/* Main content */}
      <main
        style={{
          position: 'relative', zIndex: 1,
          marginLeft: isDesktop ? 220 : 0,
          minHeight: '100svh',
          transition: 'margin-left 0.3s',
        }}
      >
        <Suspense fallback={<div style={{ padding: 40, color: 'var(--text-muted)' }} />}>
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <Screen />
            </motion.div>
          </AnimatePresence>
        </Suspense>
      </main>

      {/* Mobile bottom nav */}
      {!isDesktop && <BottomNav />}

      {/* Global overlays */}
      <HabitForm />
      <HabitDetail />
      <MilestoneModal />
      <RecoveryScreen />
    </div>
  );
}
