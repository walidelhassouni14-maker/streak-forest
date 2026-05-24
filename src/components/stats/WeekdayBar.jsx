const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export function WeekdayBar({ counts = [] }) {
  const max = Math.max(...counts, 1);
  return (
    <div style={{ display: 'flex', gap: 6, alignItems: 'flex-end', height: 60 }}>
      {DAYS.map((d, i) => (
        <div key={d} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
          <div
            style={{
              width: '100%', borderRadius: 4,
              background: counts[i] > 0 ? 'var(--primary)' : 'var(--card-border)',
              height: `${Math.max(4, (counts[i] / max) * 44)}px`,
              transition: 'height 0.5s ease',
            }}
          />
          <span style={{ fontSize: 10, color: 'var(--text-muted)', fontWeight: 600 }}>{d[0]}</span>
        </div>
      ))}
    </div>
  );
}

export default WeekdayBar;
