import { HabitIcon, ICON_NAMES } from './HabitIcon';

export function EmojiPicker({ value, onChange }) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(8, 1fr)', gap: 6 }}>
      {ICON_NAMES.map(name => {
        const selected = value === name;
        return (
          <button
            key={name}
            type="button"
            onClick={() => onChange(name)}
            title={name}
            style={{
              height: 40, borderRadius: 8, cursor: 'pointer', border: '1px solid',
              borderColor: selected ? 'var(--primary)' : 'var(--card-border)',
              background: selected ? 'var(--primary-dim)' : 'transparent',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              transition: 'all 0.15s',
              color: selected ? 'var(--primary)' : 'var(--text-secondary)',
            }}
          >
            <HabitIcon name={name} size={16} color="currentColor" />
          </button>
        );
      })}
    </div>
  );
}

export default EmojiPicker;
