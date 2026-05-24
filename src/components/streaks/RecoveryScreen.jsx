import { motion, AnimatePresence } from 'framer-motion';
import { RotateCcw, ArrowRight } from 'lucide-react';
import { useUIStore } from '../../store/uiStore';
import { Button } from '../ui/Button';

export function RecoveryScreen() {
  const { showRecovery, closeRecovery } = useUIStore();

  return (
    <AnimatePresence>
      {showRecovery && (
        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          style={{
            position: 'fixed', inset: 0, zIndex: 300,
            background: 'rgba(8,12,8,0.96)',
            backdropFilter: 'blur(16px)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            padding: 32, flexDirection: 'column', textAlign: 'center', gap: 28,
          }}
        >
          <motion.div
            initial={{ scale: 0.7, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.1, type: 'spring', damping: 18 }}
            style={{
              width: 72, height: 72, borderRadius: 20,
              background: 'rgba(220,38,38,0.1)',
              border: '1px solid rgba(220,38,38,0.25)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}
          >
            <RotateCcw size={30} color="var(--danger)" strokeWidth={1.5} />
          </motion.div>

          <motion.div initial={{ y: 16, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.25 }}>
            <p style={{ fontSize: 12, fontWeight: 600, color: 'var(--danger)', letterSpacing: 2, textTransform: 'uppercase', margin: '0 0 12px' }}>
              Streak lost
            </p>
            <h2 style={{ fontSize: 24, fontWeight: 700, color: 'var(--text-primary)', margin: '0 0 12px', letterSpacing: -0.3, lineHeight: 1.3 }}>
              Your streak is gone.
            </h2>
            <p style={{ fontSize: 15, color: 'var(--text-secondary)', lineHeight: 1.7, maxWidth: 320, margin: 0 }}>
              But your <strong style={{ color: 'var(--success)' }}>next</strong> streak starts right now.
              Never miss twice. That's the only rule.
            </p>
          </motion.div>

          <motion.div
            initial={{ y: 16, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.4 }}
            style={{
              padding: '14px 18px', borderRadius: 10,
              background: 'var(--card)', border: '1px solid var(--card-border)',
              maxWidth: 320, textAlign: 'left',
            }}
          >
            <p style={{ margin: 0, fontSize: 13, fontStyle: 'italic', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
              "The comeback is always stronger than the setback."
            </p>
          </motion.div>

          <motion.div initial={{ y: 16, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.5 }}>
            <Button size="lg" onClick={closeRecovery}>
              Start today <ArrowRight size={15} style={{ marginLeft: 4, verticalAlign: 'middle' }} />
            </Button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default RecoveryScreen;
