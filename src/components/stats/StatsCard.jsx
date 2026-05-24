import { Card } from '../ui/Card';

export function StatsCard({ label, value, color = 'var(--text-primary)', icon }) {
  return (
    <Card style={{ padding: '16px 20px', textAlign: 'center', minWidth: 110 }}>
      {icon && (
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 8, color: color, opacity: 0.7 }}>
          {icon}
        </div>
      )}
      <div className="flip-digit" style={{ fontSize: 24, fontWeight: 700, color }}>
        {value}
      </div>
      <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 4, fontWeight: 600, letterSpacing: 0.3, textTransform: 'uppercase' }}>
        {label}
      </div>
    </Card>
  );
}

export default StatsCard;
