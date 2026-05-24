import { Home, BarChart2, Plus, Calendar, Settings } from 'lucide-react';
import { useUIStore } from '../../store/uiStore';
import { motion } from 'framer-motion';

const tabs = [
  { id: 'today',    label: 'Today',    Icon: Home },
  { id: 'stats',    label: 'Stats',    Icon: BarChart2 },
  { id: 'add',      label: 'Add',      Icon: Plus },
  { id: 'calendar', label: 'Calendar', Icon: Calendar },
  { id: 'settings', label: 'Settings', Icon: Settings },
];

export function BottomNav() {
  const { activeTab, setActiveTab, openHabitForm } = useUIStore();

  const handleTab = (id) => {
    if (id === 'add') { openHabitForm(); return; }
    setActiveTab(id);
  };

  return (
    <nav
      className="bottom-nav"
      style={{
        position: 'fixed', bottom: 0, left: 0, right: 0,
        background: 'rgba(26,42,26,0.95)',
        backdropFilter: 'blur(16px)',
        borderTop: '1px solid var(--card-border)',
        display: 'flex',
        justifyContent: 'space-around',
        alignItems: 'center',
        paddingTop: 8,
        zIndex: 100,
      }}
    >
      {tabs.map(({ id, label, Icon }) => {
        const active = activeTab === id;
        return (
          <button
            key={id}
            onClick={() => handleTab(id)}
            style={{
              flex: 1, display: 'flex', flexDirection: 'column',
              alignItems: 'center', gap: 3,
              background: 'transparent', border: 'none',
              cursor: 'pointer', padding: '6px 0',
              color: active ? 'var(--success)' : 'var(--text-muted)',
              transition: 'color 0.2s',
            }}
          >
            {id === 'add' ? (
              <div style={{
                width: 44, height: 44, borderRadius: 22,
                background: 'var(--primary)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                marginTop: -14,
                boxShadow: '0 4px 16px rgba(74,158,92,0.4)',
              }}>
                <Icon size={22} color="#0d1a0d" />
              </div>
            ) : (
              <>
                <Icon size={20} />
                <span style={{ fontSize: 11, fontWeight: 600 }}>{label}</span>
                {active && (
                  <motion.div
                    layoutId="nav-dot"
                    style={{ width: 4, height: 4, borderRadius: 2, background: 'var(--success)' }}
                  />
                )}
              </>
            )}
          </button>
        );
      })}
    </nav>
  );
}

export default BottomNav;
