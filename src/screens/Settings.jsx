import { useUserStore } from '../store/userStore';
import { useNotificationStore } from '../store/notificationStore';
import { useHabitsStore } from '../store/habitsStore';
import { db } from '../lib/db';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';

function Toggle({ value, onChange }) {
  return (
    <button
      type="button" onClick={() => onChange(!value)}
      style={{
        width: 44, height: 26, borderRadius: 13,
        background: value ? 'var(--primary)' : 'var(--card-border)',
        border: 'none', cursor: 'pointer', position: 'relative', transition: 'background 0.2s',
      }}
    >
      <div style={{
        position: 'absolute', top: 3, left: value ? 20 : 3,
        width: 20, height: 20, borderRadius: 10, background: '#fff', transition: 'left 0.2s',
      }} />
    </button>
  );
}

function Section({ title, children }) {
  return (
    <div style={{ marginBottom: 24 }}>
      <h3 style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-muted)', letterSpacing: 1.5, textTransform: 'uppercase', margin: '0 0 12px' }}>
        {title}
      </h3>
      <Card style={{ padding: '4px 0' }}>{children}</Card>
    </div>
  );
}

function Row({ label, sub, right }) {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '14px 20px', borderBottom: '1px solid var(--card-border)',
    }}>
      <div>
        <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--text-primary)' }}>{label}</div>
        {sub && <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2 }}>{sub}</div>}
      </div>
      {right}
    </div>
  );
}

export function Settings() {
  const { user, settings, updateSettings, setUser, logout, setOnboardingComplete } = useUserStore();
  const { enabled, setEnabled, requestPermission } = useNotificationStore();
  const { habits } = useHabitsStore();

  const exportJSON = async () => {
    const completions = await db.completions.toArray();
    const streaks = await db.streaks.toArray();
    const blob = new Blob([JSON.stringify({ habits, completions, streaks }, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a'); a.href = url; a.download = 'streakforest-export.json'; a.click();
    URL.revokeObjectURL(url);
  };

  const exportCSV = async () => {
    const completions = await db.completions.toArray();
    const habitMap = {};
    habits.forEach(h => { habitMap[h.id] = h.name; });
    const rows = [['Habit', 'Completed At', 'Value', 'Note']];
    completions.forEach(c => {
      rows.push([habitMap[c.habitId] || c.habitId, c.completedAt, c.value || '', c.note || '']);
    });
    const csv = rows.map(r => r.map(v => `"${String(v).replace(/"/g, '""')}"`).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob); const a = document.createElement('a');
    a.href = url; a.download = 'streakforest-export.csv'; a.click();
    URL.revokeObjectURL(url);
  };

  const handleLogout = () => {
    setOnboardingComplete(false);
    logout();
  };

  return (
    <div style={{ padding: '20px 20px 100px', maxWidth: 720, margin: '0 auto' }}>
      <h2 style={{ fontSize: 22, fontWeight: 700, color: 'var(--text-primary)', margin: '0 0 24px' }}>Settings</h2>

      <Section title="Account">
        <Row label="Name" right={
          <input
            value={user?.name || ''}
            onChange={e => setUser({ ...user, name: e.target.value })}
            style={{ width: 140, textAlign: 'right', padding: '6px 10px', fontSize: 13 }}
            placeholder="Your name"
          />
        } />
        <Row label="City (weather)" right={
          <input
            value={settings.city || 'Casablanca'}
            onChange={e => updateSettings({ city: e.target.value })}
            style={{ width: 140, textAlign: 'right', padding: '6px 10px', fontSize: 13 }}
            placeholder="City name"
          />
        } />
        <div style={{ padding: '14px 20px' }}>
          <Button variant="ghost" onClick={handleLogout} fullWidth>Sign out</Button>
        </div>
      </Section>

      <Section title="Notifications">
        <Row label="Enabled" sub="Push notifications" right={
          <Toggle value={enabled} onChange={async (v) => {
            if (v) await requestPermission();
            else setEnabled(false);
          }} />
        } />
        <Row label="At-risk alert" sub="Notified if not done by" right={
          <input type="time" value={`${settings.atRiskHour?.toString().padStart(2,'0')}:00`}
            onChange={e => updateSettings({ atRiskHour: parseInt(e.target.value.split(':')[0]) })}
            style={{ width: 90, padding: '6px 10px', fontSize: 13 }}
          />
        } />
        <Row label="Critical alert" right={
          <input type="time" value={`${settings.criticalHour?.toString().padStart(2,'0')}:00`}
            onChange={e => updateSettings({ criticalHour: parseInt(e.target.value.split(':')[0]) })}
            style={{ width: 90, padding: '6px 10px', fontSize: 13 }}
          />
        } />
      </Section>

      <Section title="Day Settings">
        <Row label="Day resets at" sub="Habits refresh at this time" right={
          <input type="time" value={`${settings.dayResetHour?.toString().padStart(2,'0')}:00`}
            onChange={e => updateSettings({ dayResetHour: parseInt(e.target.value.split(':')[0]) })}
            style={{ width: 90, padding: '6px 10px', fontSize: 13 }}
          />
        } />
        <Row label="Week starts on" right={
          <select value={settings.weekStart} onChange={e => updateSettings({ weekStart: e.target.value })}
            style={{ width: 100, padding: '6px 10px', fontSize: 13 }}>
            <option value="monday">Monday</option>
            <option value="sunday">Sunday</option>
          </select>
        } />
      </Section>

      <Section title="Data">
        <div style={{ padding: '14px 20px', display: 'flex', flexDirection: 'column', gap: 10 }}>
          <Button variant="ghost" onClick={exportJSON} fullWidth>Export as JSON</Button>
          <Button variant="ghost" onClick={exportCSV} fullWidth>Export as CSV</Button>
        </div>
      </Section>

      <Section title="Theme">
        <Row label="Dark" sub="Currently active" right={
          <span style={{ fontSize: 11, color: 'var(--primary)', fontWeight: 700, padding: '3px 10px', background: 'var(--primary-dim)', borderRadius: 5, letterSpacing: 0.5, textTransform: 'uppercase' }}>Active</span>
        } />
        <Row label="More themes" sub="Coming soon" right={
          <span style={{ fontSize: 11, color: 'var(--text-muted)', padding: '3px 10px', background: 'var(--card-border)', borderRadius: 5, letterSpacing: 0.5, textTransform: 'uppercase' }}>Soon</span>
        } />
      </Section>
    </div>
  );
}

export default Settings;
