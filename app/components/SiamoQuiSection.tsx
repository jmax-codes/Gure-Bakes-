'use client';
import { motion } from 'motion/react';

export default function SiamoQuiSection() {
  return (
    <div className="w-full relative py-32 md:py-48 overflow-hidden flex flex-col items-center justify-center bg-gure-cream min-h-screen">
      {/* Background Line Drop */}
      <motion.div 
        className="absolute top-0 w-[2px] h-[64px] md:h-[120px] bg-gure-gold left-1/2 -ml-[1px] origin-top"
        initial={{ scaleY: 0 }}
        whileInView={{ scaleY: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.5, ease: "circOut" }}
      />
      
      <motion.div 
        className="relative text-center font-serif text-[45px] sm:text-[60px] md:text-[100px] lg:text-[150px] leading-[1.1] text-gure-darkbrown w-[95%] md:w-[80%] z-20 tracking-tighter my-8 md:my-12"
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.5, ease: "easeOut" }}
      >
        ARTISANAL,<br/>
        FRESH,<br/>
        WARM &<br/>
        AUTHENTIC
      </motion.div>

      {/* Bottom line */}
      <motion.div 
        className="absolute bottom-0 w-[2px] h-[64px] md:h-[120px] bg-gure-gold left-1/2 -ml-[1px] origin-bottom"
        initial={{ scaleY: 0 }}
        whileInView={{ scaleY: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.5, ease: "circOut" }}
      />
    </div>
  );
}
