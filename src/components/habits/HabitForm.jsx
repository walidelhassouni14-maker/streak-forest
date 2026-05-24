import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { useHabitsStore } from '../../store/habitsStore';
import { useUIStore } from '../../store/uiStore';
import { EmojiPicker } from '../ui/EmojiPicker';
import { ColorPicker } from '../ui/ColorPicker';
import { Button } from '../ui/Button';

const DAYS = ['S','M','T','W','T','F','S'];

const defaultForm = {
  name: '', icon: '🔥', color: '#4a9e5c',
  frequency: 'daily', customDays: [1,2,3,4,5],
  type: 'binary', targetValue: '', unit: '',
  difficulty: 'medium', reminderTime: '',
  whyText: '', streakFreezeEnabled: true,
};

export function HabitForm() {
  const { habitFormOpen, editingHabit, closeHabitForm } = useUIStore();
  const { addHabit, updateHabit } = useHabitsStore();
  const [form, setForm] = useState(defaultForm);
  const [tab, setTab] = useState('basics');

  useEffect(() => {
    if (editingHabit) setForm({ ...defaultForm, ...editingHabit });
    else setForm(defaultForm);
    setTab('basics');
  }, [editingHabit, habitFormOpen]);

  const set = (field, value) => setForm(f => ({ ...f, [field]: value }));
  const toggleDay = (i) => {
    const days = form.customDays.includes(i)
      ? form.customDays.filter(d => d !== i)
      : [...form.customDays, i];
    set('customDays', days);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim()) return;
    if (editingHabit) {
      await updateHabit(editingHabit.id, form);
    } else {
      await addHabit(form);
    }
    closeHabitForm();
  };

  return (
    <AnimatePresence>
      {habitFormOpen && (
        <>
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={closeHabitForm}
            style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)', zIndex: 200 }}
          />
          <motion.div
            key="sheet"
            initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 300 }}
            style={{
              position: 'fixed', bottom: 0, left: 0, right: 0, zIndex: 201,
              maxHeight: '90vh', overflowY: 'auto',
              background: 'var(--card)', borderRadius: '20px 20px 0 0',
              border: '1px solid var(--card-border)', padding: '0 0 32px',
            }}
          >
            {/* Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px 24px 0' }}>
              <h2 style={{ margin: 0, fontSize: 18, fontWeight: 700 }}>
                {editingHabit ? 'Edit Habit' : 'New Habit'}
              </h2>
              <button onClick={closeHabitForm} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-secondary)' }}>
                <X size={20} />
              </button>
            </div>

            {/* Tabs */}
            <div style={{ display: 'flex', gap: 8, padding: '16px 24px 0', borderBottom: '1px solid var(--card-border)', marginBottom: 20 }}>
              {['basics','schedule','motivation'].map(t => (
                <button key={t} onClick={() => setTab(t)} style={{
                  padding: '8px 16px', borderRadius: '8px 8px 0 0', border: 'none', cursor: 'pointer',
                  background: tab === t ? 'var(--bg)' : 'transparent',
                  color: tab === t ? 'var(--primary)' : 'var(--text-muted)',
                  fontWeight: 600, fontSize: 13, textTransform: 'capitalize',
                }}>
                  {t}
                </button>
              ))}
            </div>

            <form onSubmit={handleSubmit} style={{ padding: '0 24px' }}>
              {tab === 'basics' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                  <div>
                    <label style={{ fontSize: 13, color: 'var(--text-secondary)', fontWeight: 600, display: 'block', marginBottom: 8 }}>Name</label>
                    <input value={form.name} onChange={e => set('name', e.target.value)} placeholder="e.g. Morning workout" required />
                  </div>

                  <div>
                    <label style={{ fontSize: 13, color: 'var(--text-secondary)', fontWeight: 600, display: 'block', marginBottom: 8 }}>Icon</label>
                    <EmojiPicker value={form.icon} onChange={v => set('icon', v)} />
                  </div>

                  <div>
                    <label style={{ fontSize: 13, color: 'var(--text-secondary)', fontWeight: 600, display: 'block', marginBottom: 8 }}>Color</label>
                    <ColorPicker value={form.color} onChange={v => set('color', v)} />
                  </div>

                  <div>
                    <label style={{ fontSize: 13, color: 'var(--text-secondary)', fontWeight: 600, display: 'block', marginBottom: 8 }}>Type</label>
                    <div style={{ display: 'flex', gap: 8 }}>
                      {['binary','quantified'].map(t => (
                        <button key={t} type="button" onClick={() => set('type', t)} style={{
                          flex: 1, padding: '10px', borderRadius: 10, border: '1px solid',
                          borderColor: form.type === t ? 'var(--primary)' : 'var(--card-border)',
                          background: form.type === t ? 'rgba(74,158,92,0.15)' : 'var(--bg)',
                          color: form.type === t ? 'var(--primary)' : 'var(--text-secondary)',
                          fontWeight: 600, cursor: 'pointer', fontSize: 13, textTransform: 'capitalize',
                        }}>
                          {t === 'binary' ? '✓ Done / Not done' : '🔢 Quantified'}
                        </button>
                      ))}
                    </div>
                  </div>

                  {form.type === 'quantified' && (
                    <div style={{ display: 'flex', gap: 10 }}>
                      <div style={{ flex: 1 }}>
                        <label style={{ fontSize: 12, color: 'var(--text-muted)', display: 'block', marginBottom: 6 }}>Target</label>
                        <input type="number" value={form.targetValue} onChange={e => set('targetValue', e.target.value)} placeholder="e.g. 8" />
                      </div>
                      <div style={{ flex: 1 }}>
                        <label style={{ fontSize: 12, color: 'var(--text-muted)', display: 'block', marginBottom: 6 }}>Unit</label>
                        <input value={form.unit} onChange={e => set('unit', e.target.value)} placeholder="e.g. glasses" />
                      </div>
                    </div>
                  )}

                  <div>
                    <label style={{ fontSize: 13, color: 'var(--text-secondary)', fontWeight: 600, display: 'block', marginBottom: 8 }}>Difficulty</label>
                    <div style={{ display: 'flex', gap: 8 }}>
                      {[
                        { k: 'easy', label: 'Easy', color: '#22c55e' },
                        { k: 'medium', label: 'Medium', color: '#f97316' },
                        { k: 'hard', label: 'Hard', color: '#ef4444' },
                      ].map(({ k, label, color }) => (
                        <button key={k} type="button" onClick={() => set('difficulty', k)} style={{
                          flex: 1, padding: '10px', borderRadius: 10,
                          border: `1px solid ${form.difficulty === k ? color : 'var(--card-border)'}`,
                          background: form.difficulty === k ? `${color}22` : 'var(--bg)',
                          color: form.difficulty === k ? color : 'var(--text-secondary)',
                          fontWeight: 700, cursor: 'pointer', fontSize: 13,
                        }}>
                          {label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {tab === 'schedule' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                  <div>
                    <label style={{ fontSize: 13, color: 'var(--text-secondary)', fontWeight: 600, display: 'block', marginBottom: 8 }}>Frequency</label>
                    <div style={{ display: 'flex', gap: 8 }}>
                      {['daily','weekly','custom'].map(f => (
                        <button key={f} type="button" onClick={() => set('frequency', f)} style={{
                          flex: 1, padding: '10px', borderRadius: 10, border: '1px solid',
                          borderColor: form.frequency === f ? 'var(--primary)' : 'var(--card-border)',
                          background: form.frequency === f ? 'rgba(74,158,92,0.15)' : 'var(--bg)',
                          color: form.frequency === f ? 'var(--primary)' : 'var(--text-secondary)',
                          fontWeight: 600, cursor: 'pointer', fontSize: 13, textTransform: 'capitalize',
                        }}>
                          {f}
                        </button>
                      ))}
                    </div>
                  </div>

                  {(form.frequency === 'custom' || form.frequency === 'weekly') && (
                    <div>
                      <label style={{ fontSize: 13, color: 'var(--text-secondary)', fontWeight: 600, display: 'block', marginBottom: 8 }}>Days</label>
                      <div style={{ display: 'flex', gap: 6 }}>
                        {DAYS.map((d, i) => (
                          <button key={i} type="button" onClick={() => toggleDay(i)} style={{
                            flex: 1, height: 40, borderRadius: 10, border: '1px solid',
                            borderColor: form.customDays.includes(i) ? 'var(--primary)' : 'var(--card-border)',
                            background: form.customDays.includes(i) ? 'rgba(74,158,92,0.2)' : 'var(--bg)',
                            color: form.customDays.includes(i) ? 'var(--primary)' : 'var(--text-muted)',
                            fontWeight: 700, cursor: 'pointer', fontSize: 12,
                          }}>
                            {d}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  <div>
                    <label style={{ fontSize: 13, color: 'var(--text-secondary)', fontWeight: 600, display: 'block', marginBottom: 8 }}>Reminder time</label>
                    <input type="time" value={form.reminderTime} onChange={e => set('reminderTime', e.target.value)} />
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <div>
                      <p style={{ margin: 0, fontSize: 14, fontWeight: 600, color: 'var(--text-primary)' }}>Streak Freeze</p>
                      <p style={{ margin: 0, fontSize: 12, color: 'var(--text-muted)' }}>1 free freeze per week</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => set('streakFreezeEnabled', !form.streakFreezeEnabled)}
                      style={{
                        width: 44, height: 26, borderRadius: 13,
                        background: form.streakFreezeEnabled ? 'var(--primary)' : 'var(--card-border)',
                        border: 'none', cursor: 'pointer', transition: 'background 0.2s', position: 'relative',
                      }}
                    >
                      <div style={{
                        position: 'absolute', top: 3, left: form.streakFreezeEnabled ? 20 : 3,
                        width: 20, height: 20, borderRadius: 10, background: '#fff',
                        transition: 'left 0.2s',
                      }} />
                    </button>
                  </div>
                </div>
              )}

              {tab === 'motivation' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                  <div>
                    <label style={{ fontSize: 13, color: 'var(--text-secondary)', fontWeight: 600, display: 'block', marginBottom: 8 }}>
                      Why am I doing this?
                    </label>
                    <textarea
                      value={form.whyText}
                      onChange={e => set('whyText', e.target.value)}
                      placeholder="Write your reason here. This will appear when you're struggling..."
                      rows={4}
                      style={{ resize: 'vertical' }}
                    />
                    <p style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 6 }}>
                      This appears on your habit detail and during hard moments.
                    </p>
                  </div>
                </div>
              )}

              <div style={{ display: 'flex', gap: 12, marginTop: 28 }}>
                <Button variant="ghost" onClick={closeHabitForm} fullWidth>Cancel</Button>
                <Button type="submit" fullWidth>{editingHabit ? 'Save Changes' : 'Create Habit'}</Button>
              </div>
            </form>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

export default HabitForm;
