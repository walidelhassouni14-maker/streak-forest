import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

export function Modal({ open, onClose, title, children, fullScreen }) {
  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            style={{
              position: 'fixed', inset: 0,
              background: 'rgba(0,0,0,0.6)',
              backdropFilter: 'blur(4px)',
              zIndex: 200,
            }}
          />
          <motion.div
            key="modal"
            initial={{ opacity: 0, y: fullScreen ? '100%' : 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: fullScreen ? '100%' : 40 }}
            transition={{ type: 'spring', damping: 28, stiffness: 300 }}
            style={{
              position: 'fixed',
              zIndex: 201,
              ...(fullScreen
                ? { inset: 0, borderRadius: 0, overflowY: 'auto' }
                : {
                    bottom: 0, left: 0, right: 0,
                    maxHeight: '90vh',
                    borderRadius: '20px 20px 0 0',
                    overflowY: 'auto',
                    '@media (min-width: 768px)': {
                      top: '50%', left: '50%',
                      transform: 'translate(-50%, -50%)',
                      width: 480, maxHeight: '80vh',
                      borderRadius: 20,
                    },
                  }),
              background: 'var(--card)',
              border: '1px solid var(--card-border)',
              padding: '24px',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
              {title && <h2 style={{ margin: 0, fontSize: 18, fontWeight: 700, color: 'var(--text-primary)' }}>{title}</h2>}
              <button
                onClick={onClose}
                style={{
                  background: 'transparent', border: 'none', cursor: 'pointer',
                  color: 'var(--text-secondary)', marginLeft: 'auto', padding: 4,
                }}
              >
                <X size={20} />
              </button>
            </div>
            {children}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

export default Modal;
