import { useState, useEffect } from 'react';
import { db } from '../../lib/db';
import { useHabitsStore } from '../../store/habitsStore';

function getCellColor(pct) {
  if (pct === 0) return '#1a2a1a';
  if (pct < 50)  return '#2d5a2d';
  if (pct < 80)  return '#4a9e5c';
  if (pct < 100) return '#22c55e';
  return '#86efac';
}

export function HeatmapGrid({ weeks = 14 }) {
  const { habits } = useHabitsStore();
  const [cells, setCells] = useState([]);
  const [tooltip, setTooltip] = useState(null);

  useEffect(() => {
    if (!habits.length) return;
    (async () => {
      const days = weeks * 7;
      const today = new Date();
      const result = [];

      for (let i = days - 1; i >= 0; i--) {
        const d = new Date(today);
        d.setDate(d.getDate() - i);
        const key = d.toISOString().slice(0, 10);
        const start = new Date(key + 'T00:00:00');
        const end   = new Date(key + 'T23:59:59');
        let completed = 0;

        for (const h of habits) {
          const c = await db.completions.where('habitId').equals(h.id)
            .filter(c => { const dt = new Date(c.completedAt); return dt >= start && dt <= end; })
            .count();
          if (c > 0) completed++;
        }

        const pct = habits.length > 0 ? Math.round((completed / habits.length) * 100) : 0;
        result.push({ key, pct, completed, total: habits.length, date: d });
      }
      setCells(result);
    })();
  }, [habits, weeks]);

  const months = [];
  cells.forEach((c, i) => {
    if (i === 0 || c.date.getDate() === 1) {
      months.push({ label: c.date.toLocaleDateString('en-US', { month: 'short' }), index: i });
    }
  });

  return (
    <div style={{ position: 'relative' }}>
      <div style={{ overflowX: 'auto', paddingBottom: 8 }}>
        <div style={{ display: 'flex', gap: 4, minWidth: weeks * 22 }}>
          {Array.from({ length: weeks }, (_, w) => (
            <div key={w} style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
              {cells.slice(w * 7, w * 7 + 7).map((cell, d) => (
                <div
                  key={cell.key}
                  title={`${cell.key}: ${cell.completed}/${cell.total} habits`}
                  onClick={() => setTooltip(tooltip?.key === cell.key ? null : cell)}
                  style={{
                    width: 18, height: 18, borderRadius: 4,
                    background: getCellColor(cell.pct),
                    cursor: 'pointer',
                    boxShadow: cell.pct === 100 ? '0 0 6px rgba(134,239,172,0.4)' : 'none',
                    transition: 'transform 0.1s',
                  }}
                  onMouseEnter={e => e.target.style.transform = 'scale(1.2)'}
                  onMouseLeave={e => e.target.style.transform = 'scale(1)'}
                />
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Tooltip */}
      {tooltip && (
        <div style={{
          position: 'absolute', bottom: '100%', left: '50%', transform: 'translateX(-50%)',
          background: 'var(--card)', border: '1px solid var(--card-border)',
          borderRadius: 10, padding: '10px 14px', boxShadow: 'var(--card-shadow)',
          fontSize: 13, color: 'var(--text-primary)', whiteSpace: 'nowrap', zIndex: 10,
          marginBottom: 8,
        }}>
          <strong>{new Date(tooltip.key).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}</strong>
          <br />
          <span style={{ color: 'var(--text-secondary)' }}>
            {tooltip.completed}/{tooltip.total} habits · {tooltip.pct}%
          </span>
        </div>
      )}

      {/* Legend */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 12 }}>
        <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>Less</span>
        {['#1a2a1a','#2d5a2d','#4a9e5c','#22c55e','#86efac'].map(c => (
          <div key={c} style={{ width: 14, height: 14, borderRadius: 3, background: c }} />
        ))}
        <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>More</span>
      </div>
    </div>
  );
}

export default HeatmapGrid;
