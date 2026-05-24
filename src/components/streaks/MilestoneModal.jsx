import { motion, AnimatePresence } from 'framer-motion';
import { Award, ArrowRight } from 'lucide-react';
import { useUIStore } from '../../store/uiStore';
import { ConfettiOverlay } from '../ui/ConfettiOverlay';
import { Button } from '../ui/Button';

export function MilestoneModal() {
  const { showMilestone, milestoneData, closeMilestone } = useUIStore();

  return (
    <AnimatePresence>
      {showMilestone && milestoneData && (
        <>
          <ConfettiOverlay show />
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            style={{
              position: 'fixed', inset: 0, zIndex: 300,
              background: 'rgba(8,12,8,0.96)',
              backdropFilter: 'blur(16px)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              padding: 32, flexDirection: 'column', textAlign: 'center', gap: 24,
            }}
          >
            <motion.div
              initial={{ scale: 0.6, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: 'spring', damping: 16, delay: 0.1 }}
              style={{
                width: 80, height: 80, borderRadius: 24,
                background: 'rgba(22,163,74,0.12)',
                border: '1px solid rgba(22,163,74,0.3)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}
            >
              <Award size={38} color="var(--primary)" strokeWidth={1.5} />
            </motion.div>

            <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.3 }}>
              <p style={{ fontSize: 12, fontWeight: 600, color: 'var(--primary)', letterSpacing: 2, textTransform: 'uppercase', margin: '0 0 12px' }}>
                Milestone reached
              </p>
              <h2 style={{ fontSize: 26, fontWeight: 700, color: 'var(--text-primary)', margin: '0 0 12px', lineHeight: 1.3, letterSpacing: -0.3 }}>
                {milestoneData.message}
              </h2>
              <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.7, maxWidth: 340, margin: 0 }}>
                {milestoneData.sub}
              </p>
            </motion.div>

            <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.5 }}>
              <Button size="lg" onClick={closeMilestone}>
                Keep going <ArrowRight size={15} style={{ marginLeft: 4, verticalAlign: 'middle' }} />
              </Button>
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

export default MilestoneModal;
