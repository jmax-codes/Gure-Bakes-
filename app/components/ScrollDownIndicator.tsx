'use client';
import { motion, useScroll, useTransform } from 'motion/react';

export default function ScrollDownIndicator() {
  const { scrollY } = useScroll();
  const opacity = useTransform(scrollY, [0, 500], [1, 0]);

  return (
    <motion.div
      style={{ opacity }}
      className="absolute top-0 left-0 w-full h-full pointer-events-none z-10 flex flex-col items-center justify-end"
    >
      <div className="relative pt-[150px] w-full h-[50vh] md:h-[360px]">
        <motion.div
          animate={{ 
            scaleY: [0, 1, 1, 0], 
            transformOrigin: ["0% 0%", "0% 0%", "0% 100%", "0% 100%"] 
          }}
          transition={{ 
            duration: 3.9, 
            repeat: Infinity, 
            ease: [1, 0, 0, 1], 
            times: [0, 0.5, 0.501, 1] 
          }}
          className="absolute top-0 left-1/2 w-[2px] h-full bg-gure-gold -ml-[1px]"
        />
      </div>
    </motion.div>
  );
}
