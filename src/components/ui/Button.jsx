import { motion } from 'framer-motion';

const variants = {
  primary: { bg: 'var(--primary)', color: 'var(--bg)', border: 'none' },
  danger:  { bg: 'var(--danger)',  color: '#fff',       border: 'none' },
  ghost:   { bg: 'transparent',    color: 'var(--text-secondary)', border: '1px solid var(--card-border)' },
  success: { bg: 'var(--success)', color: 'var(--bg)',  border: 'none' },
};

export function Button({ children, variant = 'primary', onClick, disabled, className = '', fullWidth, size = 'md' }) {
  const v = variants[variant] || variants.primary;
  const pad = size === 'sm' ? '8px 14px' : size === 'lg' ? '14px 28px' : '11px 20px';
  const fs  = size === 'sm' ? '13px'    : size === 'lg' ? '17px'      : '15px';

  return (
    <motion.button
      onClick={onClick}
      disabled={disabled}
      whileTap={{ scale: 0.97 }}
      style={{
        background: v.bg,
        color: v.color,
        border: v.border,
        borderRadius: 10,
        padding: pad,
        fontSize: fs,
        fontWeight: 600,
        fontFamily: 'var(--font-body)',
        cursor: disabled ? 'not-allowed' : 'pointer',
        opacity: disabled ? 0.5 : 1,
        width: fullWidth ? '100%' : undefined,
        transition: 'opacity 0.2s',
      }}
      className={className}
    >
      {children}
    </motion.button>
  );
}

export default Button;
