import { useState, useEffect } from 'react';

function Segment({ value, label }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
      <div
        style={{
          background: 'var(--bg)',
          border: '1px solid var(--card-border)',
          borderRadius: 10,
          padding: '6px 12px',
          minWidth: 60,
          textAlign: 'center',
          boxShadow: 'inset 0 2px 8px rgba(0,0,0,0.5)',
        }}
      >
        <span className="flip-digit" style={{ fontSize: 32 }}>
          {String(value).padStart(2, '0')}
        </span>
      </div>
      <span style={{ fontSize: 10, color: 'var(--text-muted)', fontWeight: 600, letterSpacing: 1 }}>
        {label}
      </span>
    </div>
  );
}

export function FlipClock() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const id = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
      <Segment value={time.getHours()} label="HRS" />
      <span className="flip-digit" style={{ fontSize: 28, marginBottom: 14, color: 'var(--text-muted)' }}>:</span>
      <Segment value={time.getMinutes()} label="MIN" />
      <span className="flip-digit" style={{ fontSize: 28, marginBottom: 14, color: 'var(--text-muted)' }}>:</span>
      <Segment value={time.getSeconds()} label="SEC" />
    </div>
  );
}

export default FlipClock;
