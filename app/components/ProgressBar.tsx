'use client';
import { motion, useScroll } from 'motion/react';

export default function ProgressBar() {
  const { scrollYProgress } = useScroll();
  return (
    <div className="fixed top-0 left-0 right-0 h-2.5 z-50 bg-transparent">
      <motion.div
        className="h-full bg-gure-gold"
        style={{ scaleX: scrollYProgress, transformOrigin: '0% 50%' }}
      />
    </div>
  );
}
