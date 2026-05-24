import { Home, BarChart2, Plus, Calendar, Settings } from 'lucide-react';
import { AppLogo } from './AppLogo';
import { useUIStore } from '../../store/uiStore';
import { motion } from 'framer-motion';
import { useState } from 'react';

const tabs = [
  { id: 'today',    label: 'Today',    Icon: Home },
  { id: 'stats',    label: 'Stats',    Icon: BarChart2 },
  { id: 'add',      label: 'Add Habit',Icon: Plus },
  { id: 'calendar', label: 'Calendar', Icon: Calendar },
  { id: 'settings', label: 'Settings', Icon: Settings },
];

export function Sidebar() {
  const { activeTab, setActiveTab, openHabitForm } = useUIStore();
  const [collapsed, setCollapsed] = useState(false);

  const handleTab = (id) => {
    if (id === 'add') { openHabitForm(); return; }
    setActiveTab(id);
  };

  return (
    <motion.aside
      animate={{ width: collapsed ? 64 : 220 }}
      transition={{ duration: 0.3 }}
      style={{
        position: 'fixed', left: 0, top: 0, bottom: 0,
        background: 'rgba(8,12,8,0.97)',
        backdropFilter: 'blur(16px)',
        borderRight: '1px solid var(--card-border)',
        display: 'flex', flexDirection: 'column',
        padding: '24px 0',
        zIndex: 100,
        overflowX: 'hidden',
      }}
    >
      {/* Logo */}
      <div
        style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '0 16px', marginBottom: 32, cursor: 'pointer' }}
        onClick={() => setCollapsed(!collapsed)}
      >
        <AppLogo size={30} />
        {!collapsed && (
          <span style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-primary)', letterSpacing: -0.2, lineHeight: 1.25 }}>
            The best version<br />of you
          </span>
        )}
      </div>

      {/* Nav */}
      <nav style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 4, padding: '0 8px' }}>
        {tabs.map(({ id, label, Icon }) => {
          const active = activeTab === id;
          return (
            <button
              key={id}
              onClick={() => handleTab(id)}
              style={{
                display: 'flex', alignItems: 'center', gap: 12,
                padding: '12px 12px',
                borderRadius: 12,
                background: active ? 'rgba(74,158,92,0.15)' : 'transparent',
                border: 'none',
                borderLeft: active ? '3px solid var(--success)' : '3px solid transparent',
                cursor: 'pointer',
                color: active ? 'var(--success)' : 'var(--text-secondary)',
                transition: 'all 0.2s',
                whiteSpace: 'nowrap',
                overflow: 'hidden',
              }}
            >
              <Icon size={20} style={{ flexShrink: 0 }} />
              {!collapsed && <span style={{ fontSize: 14, fontWeight: 600 }}>{label}</span>}
            </button>
          );
        })}
      </nav>
    </motion.aside>
  );
}

export default Sidebar;
