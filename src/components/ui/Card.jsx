import { motion } from 'framer-motion';

export function Card({ children, className = '', hover = false, onClick, style }) {
  const base = `card ${hover ? 'card-hover cursor-pointer' : ''} ${className}`;
  if (onClick) {
    return (
      <motion.div
        className={base}
        style={style}
        onClick={onClick}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, ease: 'easeOut' }}
        whileTap={{ scale: 0.98 }}
      >
        {children}
      </motion.div>
    );
  }
  return (
    <motion.div
      className={base}
      style={style}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  );
}

export default Card;
