import { Card } from '../components/ui/Card';
import { HeatmapGrid } from '../components/stats/HeatmapGrid';

export function Calendar() {
  return (
    <div style={{ padding: '20px 20px 100px', maxWidth: 720, margin: '0 auto' }}>
      <h2 style={{ fontSize: 22, fontWeight: 700, color: 'var(--text-primary)', margin: '0 0 20px' }}>Calendar</h2>

      <Card style={{ padding: '24px' }}>
        <div style={{ marginBottom: 16 }}>
          <h3 style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-muted)', margin: '0 0 4px', letterSpacing: 1, textTransform: 'uppercase' }}>
            Contribution Grid
          </h3>
          <p style={{ fontSize: 13, color: 'var(--text-muted)', margin: 0 }}>
            Tap any square to see that day's details.
          </p>
        </div>
        <HeatmapGrid weeks={14} />
      </Card>

      <Card style={{ padding: '20px 24px', marginTop: 20 }}>
        <h3 style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-muted)', margin: '0 0 16px', letterSpacing: 1, textTransform: 'uppercase' }}>Color Guide</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {[
            { color: '#1a2a1a', label: '0% — No habits done' },
            { color: '#2d5a2d', label: '1–49% — Getting started' },
            { color: '#4a9e5c', label: '50–79% — Good day' },
            { color: '#22c55e', label: '80–99% — Great day' },
            { color: '#86efac', label: '100% — Perfect day ✨' },
          ].map(({ color, label }) => (
            <div key={label} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{ width: 22, height: 22, borderRadius: 5, background: color, border: '1px solid var(--card-border)', flexShrink: 0 }} />
              <span style={{ fontSize: 13, color: 'var(--text-secondary)' }}>{label}</span>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

export default Calendar;
