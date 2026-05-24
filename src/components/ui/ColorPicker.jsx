const COLORS = [
  '#4a9e5c', '#86efac', '#f59e0b', '#64748b',
  '#f43f5e', '#38bdf8', '#a855f7', '#eab308',
];

export function ColorPicker({ value, onChange }) {
  return (
    <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
      {COLORS.map(color => (
        <button
          key={color}
          type="button"
          onClick={() => onChange(color)}
          style={{
            width: 32, height: 32, borderRadius: '50%',
            background: color, cursor: 'pointer',
            border: value === color ? '3px solid var(--text-primary)' : '3px solid transparent',
            outline: value === color ? `2px solid ${color}` : 'none',
            outlineOffset: 2,
            transition: 'all 0.15s',
          }}
        />
      ))}
    </div>
  );
}

export default ColorPicker;
