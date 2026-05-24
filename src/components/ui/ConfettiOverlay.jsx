import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

function randomBetween(a, b) { return a + Math.random() * (b - a); }

function Particle({ x, delay, color }) {
  return (
    <motion.div
      initial={{ x, y: '50vh', opacity: 1, scale: 1 }}
      animate={{
        y: [null, `${randomBetween(10, 90)}vh`],
        x: [null, x + randomBetween(-150, 150)],
        opacity: [1, 1, 0],
        rotate: [0, randomBetween(-180, 180)],
        scale: [1, randomBetween(0.5, 1.5), 0],
      }}
      transition={{ duration: randomBetween(1.5, 2.5), delay, ease: 'easeOut' }}
      style={{
        position: 'fixed',
        width: randomBetween(6, 12),
        height: randomBetween(6, 12),
        borderRadius: Math.random() > 0.5 ? '50%' : 2,
        background: color,
        zIndex: 9999,
        pointerEvents: 'none',
      }}
    />
  );
}

const COLORS = ['#22c55e','#a855f7','#f97316','#38bdf8','#eab308','#e8f5e8'];

export function ConfettiOverlay({ show }) {
  if (!show) return null;
  const particles = Array.from({ length: 60 }, (_, i) => ({
    id: i,
    x: randomBetween(0, window.innerWidth),
    delay: randomBetween(0, 0.8),
    color: COLORS[i % COLORS.length],
  }));

  return (
    <>
      {particles.map(p => (
        <Particle key={p.id} x={p.x} delay={p.delay} color={p.color} />
      ))}
    </>
  );
}

export default ConfettiOverlay;
