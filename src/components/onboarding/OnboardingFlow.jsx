import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Check } from 'lucide-react';
import { AppLogo } from '../ui/AppLogo';
import { useUserStore } from '../../store/userStore';
import { useHabitsStore } from '../../store/habitsStore';
import { focusAreas, habitSuggestions } from '../../data/habitSuggestions';
import { HabitIcon } from '../ui/HabitIcon';
import { Button } from '../ui/Button';

function WelcomeScreen({ onNext }) {
  return (
    <motion.div
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      style={{
        display: 'flex', flexDirection: 'column', alignItems: 'center',
        justifyContent: 'center', minHeight: '100svh', padding: '40px 32px',
        textAlign: 'center', gap: 28,
      }}
    >
      {/* Logo mark */}
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.15, type: 'spring', damping: 20 }}
      >
        <AppLogo size={80} />
      </motion.div>

      <motion.div initial={{ y: 24, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.3 }}>
        <p style={{ fontSize: 11, fontWeight: 600, color: 'var(--primary)', letterSpacing: 1.5, textTransform: 'uppercase', margin: '0 0 16px' }}>
          The best version of you
        </p>
        <h1 style={{ fontSize: 34, fontWeight: 700, color: 'var(--text-primary)', margin: '0 0 14px', lineHeight: 1.2, letterSpacing: -0.5 }}>
          Most people quit.<br />You won't.
        </h1>
        <p style={{ fontSize: 15, color: 'var(--text-secondary)', lineHeight: 1.7, maxWidth: 320, margin: '0 auto 32px' }}>
          Build one habit. Stay consistent.<br />Watch your life change.
        </p>
        <Button size="lg" onClick={onNext}>
          Get started <ArrowRight size={16} style={{ marginLeft: 6, verticalAlign: 'middle' }} />
        </Button>
      </motion.div>
    </motion.div>
  );
}

function FocusAreaScreen({ onNext }) {
  const [selected, setSelected] = useState([]);
  const setFocusArea = useUserStore(s => s.setFocusArea);

  const toggle = (key) =>
    setSelected(prev => prev.includes(key) ? prev.filter(k => k !== key) : [...prev, key]);

  const handleNext = () => {
    if (!selected.length) return;
    setFocusArea(selected[0]);
    onNext(selected);
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 32 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -32 }}
      style={{ display: 'flex', flexDirection: 'column', minHeight: '100svh', padding: '56px 24px 32px', gap: 20 }}
    >
      <div style={{ marginBottom: 4 }}>
        <p style={{ fontSize: 12, fontWeight: 600, color: 'var(--primary)', letterSpacing: 2, textTransform: 'uppercase', margin: '0 0 10px' }}>Step 1 of 2</p>
        <h2 style={{ fontSize: 24, fontWeight: 700, color: 'var(--text-primary)', margin: '0 0 6px', letterSpacing: -0.3 }}>
          Focus areas
        </h2>
        <p style={{ fontSize: 14, color: 'var(--text-secondary)', margin: 0 }}>
          Select all that apply.
        </p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 8, flex: 1 }}>
        {focusAreas.map(area => {
          const isSelected = selected.includes(area.key);
          return (
            <button
              key={area.key}
              onClick={() => toggle(area.key)}
              style={{
                display: 'flex', alignItems: 'center', gap: 16,
                padding: '16px 18px', borderRadius: 12,
                background: isSelected ? 'var(--primary-dim)' : 'var(--card)',
                border: `1px solid ${isSelected ? 'rgba(22,163,74,0.4)' : 'var(--card-border)'}`,
                cursor: 'pointer', textAlign: 'left', transition: 'all 0.15s',
              }}
            >
              <div style={{
                width: 38, height: 38, borderRadius: 9, flexShrink: 0,
                background: isSelected ? 'rgba(22,163,74,0.15)' : 'rgba(255,255,255,0.04)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: isSelected ? 'var(--primary)' : 'var(--text-muted)',
                transition: 'all 0.15s',
              }}>
                <HabitIcon name={area.icon} size={18} color="currentColor" strokeWidth={1.8} />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 15, fontWeight: 600, color: 'var(--text-primary)' }}>{area.label}</div>
                <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2 }}>{area.description}</div>
              </div>
              <div style={{
                width: 20, height: 20, borderRadius: 10, flexShrink: 0,
                background: isSelected ? 'var(--primary)' : 'transparent',
                border: `1.5px solid ${isSelected ? 'var(--primary)' : 'var(--card-border)'}`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                transition: 'all 0.15s',
              }}>
                {isSelected && <Check size={11} color="#fff" strokeWidth={3} />}
              </div>
            </button>
          );
        })}
      </div>

      {selected.length > 0 && (
        <p style={{ fontSize: 12, color: 'var(--primary)', textAlign: 'center', margin: 0, fontWeight: 600 }}>
          {selected.length} area{selected.length > 1 ? 's' : ''} selected
        </p>
      )}

      <Button fullWidth size="lg" onClick={handleNext} disabled={selected.length === 0}>
        Next <ArrowRight size={15} style={{ marginLeft: 4, verticalAlign: 'middle' }} />
      </Button>
    </motion.div>
  );
}

function HabitPickerScreen({ areas }) {
  const suggestions = areas.flatMap(a => habitSuggestions[a] || []);
  const [picked, setPicked] = useState([]);
  const [nameInput, setNameInput] = useState('');
  const { addHabit } = useHabitsStore();
  const setOnboardingComplete = useUserStore(s => s.setOnboardingComplete);
  const setUser = useUserStore(s => s.setUser);

  const toggle = (s) =>
    setPicked(prev =>
      prev.some(p => p.name === s.name) ? prev.filter(p => p.name !== s.name) : [...prev, s]
    );
  const isSelected = (s) => picked.some(p => p.name === s.name);

  const handleStart = async () => {
    if (!picked.length) return;
    for (const habit of picked) {
      await addHabit({
        name: habit.name, icon: habit.icon, color: habit.color,
        frequency: 'daily', type: habit.type || 'binary',
        targetValue: habit.target || null, unit: habit.unit || '',
        difficulty: habit.difficulty, reminderTime: '',
        whyText: habit.why || '', streakFreezeEnabled: true, customDays: [],
      });
    }
    setUser({ name: nameInput || 'Forest Walker', email: '' });
    setOnboardingComplete(true);
  };

  const difficultyColor = { easy: 'var(--success)', medium: 'var(--warning)', hard: 'var(--danger)' };

  return (
    <motion.div
      initial={{ opacity: 0, x: 32 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -32 }}
      style={{ display: 'flex', flexDirection: 'column', minHeight: '100svh', padding: '56px 24px 32px', gap: 20 }}
    >
      <div style={{ marginBottom: 4 }}>
        <p style={{ fontSize: 12, fontWeight: 600, color: 'var(--primary)', letterSpacing: 2, textTransform: 'uppercase', margin: '0 0 10px' }}>Step 2 of 2</p>
        <h2 style={{ fontSize: 24, fontWeight: 700, color: 'var(--text-primary)', margin: '0 0 6px', letterSpacing: -0.3 }}>
          Pick your habits
        </h2>
        <p style={{ fontSize: 14, color: 'var(--text-secondary)', margin: 0 }}>
          Select as many as you want.
        </p>
      </div>

      <div>
        <label style={{ fontSize: 12, color: 'var(--text-muted)', display: 'block', marginBottom: 6, fontWeight: 600, letterSpacing: 0.5 }}>YOUR NAME</label>
        <input value={nameInput} onChange={e => setNameInput(e.target.value)} placeholder="What should we call you?" />
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {suggestions.map(s => {
          const sel = isSelected(s);
          return (
            <button
              key={s.name}
              onClick={() => toggle(s)}
              style={{
                display: 'flex', alignItems: 'center', gap: 14,
                padding: '14px 16px', borderRadius: 12,
                background: sel ? 'var(--primary-dim)' : 'var(--card)',
                border: `1px solid ${sel ? 'rgba(22,163,74,0.4)' : 'var(--card-border)'}`,
                cursor: 'pointer', textAlign: 'left', transition: 'all 0.15s',
              }}
            >
              <div style={{
                width: 36, height: 36, borderRadius: 9, flexShrink: 0,
                background: `${s.color}18`, border: `1px solid ${s.color}28`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: s.color,
              }}>
                <HabitIcon name={s.icon} size={17} color={s.color} strokeWidth={1.8} />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--text-primary)' }}>{s.name}</div>
                <div style={{ display: 'flex', gap: 8, marginTop: 2, alignItems: 'center' }}>
                  <span style={{ fontSize: 11, color: difficultyColor[s.difficulty] || 'var(--text-muted)', fontWeight: 600, textTransform: 'capitalize' }}>
                    {s.difficulty}
                  </span>
                  <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>
                    {s.type === 'quantified' ? `${s.target} ${s.unit}` : 'Daily'}
                  </span>
                </div>
              </div>
              <div style={{
                width: 20, height: 20, borderRadius: 10, flexShrink: 0,
                background: sel ? 'var(--primary)' : 'transparent',
                border: `1.5px solid ${sel ? 'var(--primary)' : 'var(--card-border)'}`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                transition: 'all 0.15s',
              }}>
                {sel && <Check size={11} color="#fff" strokeWidth={3} />}
              </div>
            </button>
          );
        })}
      </div>

      {picked.length > 0 && (
        <p style={{ fontSize: 12, color: 'var(--primary)', textAlign: 'center', margin: 0, fontWeight: 600 }}>
          {picked.length} habit{picked.length > 1 ? 's' : ''} selected
        </p>
      )}

      <Button fullWidth size="lg" onClick={handleStart} disabled={picked.length === 0}>
        Start tracking{picked.length > 1 ? ` (${picked.length})` : ''} <ArrowRight size={15} style={{ marginLeft: 4, verticalAlign: 'middle' }} />
      </Button>
    </motion.div>
  );
}

export function OnboardingFlow() {
  const [step, setStep] = useState(0);
  const [areas, setAreas] = useState([]);

  return (
    <div style={{ position: 'relative', zIndex: 1 }}>
      <AnimatePresence mode="wait">
        {step === 0 && <WelcomeScreen key="welcome" onNext={() => setStep(1)} />}
        {step === 1 && <FocusAreaScreen key="focus" onNext={(s) => { setAreas(s); setStep(2); }} />}
        {step === 2 && <HabitPickerScreen key="picker" areas={areas} />}
      </AnimatePresence>
    </div>
  );
}

export default OnboardingFlow;
