import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { useState, useEffect } from 'react';
import { db } from '../../lib/db';
import { useHabitsStore } from '../../store/habitsStore';

export function WeeklyChart() {
  const { habits } = useHabitsStore();
  const [data, setData] = useState([]);

  useEffect(() => {
    if (!habits.length) return;
    (async () => {
      const days = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
      const today = new Date();
      const result = [];

      for (let i = 6; i >= 0; i--) {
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
        result.push({ day: days[d.getDay()], completed });
      }
      setData(result);
    })();
  }, [habits]);

  const CustomTooltip = ({ active, payload, label }) => {
    if (!active || !payload?.length) return null;
    return (
      <div style={{ background: 'var(--card)', border: '1px solid var(--card-border)', borderRadius: 8, padding: '8px 12px', fontSize: 13 }}>
        <strong style={{ color: 'var(--text-primary)' }}>{label}</strong>
        <br />
        <span style={{ color: 'var(--success)' }}>{payload[0].value} habits</span>
      </div>
    );
  };

  return (
    <ResponsiveContainer width="100%" height={160}>
      <BarChart data={data} barSize={24} margin={{ top: 0, right: 0, bottom: 0, left: -20 }}>
        <XAxis dataKey="day" tick={{ fill: 'var(--text-muted)', fontSize: 12 }} axisLine={false} tickLine={false} />
        <YAxis tick={{ fill: 'var(--text-muted)', fontSize: 11 }} axisLine={false} tickLine={false} />
        <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(74,158,92,0.08)' }} />
        <Bar dataKey="completed" radius={[6,6,0,0]}>
          {data.map((_, i) => (
            <Cell key={i} fill={i === data.length - 1 ? '#22c55e' : '#4a9e5c'} opacity={0.85} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}

export default WeeklyChart;
