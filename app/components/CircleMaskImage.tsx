'use client';
import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import Image from 'next/image';

export default function CircleMaskImage() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 5%", "5% -20%"]
  });

  // Calculate mask size matching the GSAP animation 
  // GSAP: start: '0% 5%', end: '5% -20%', scrub: 1
  const maskSize = useTransform(scrollYProgress, [0, 1], ["20%", "150%"]);

  return (
    <div ref={ref} className="w-full relative h-[150vh] z-20">
      <motion.div 
        className="sticky top-0 w-full h-screen circle-mask"
        style={{
          WebkitMaskSize: maskSize,
          maskSize: maskSize,
        }}
      >
        <Image
          src="https://images.unsplash.com/photo-1549931319-a545dcf3bc73?q=80&w=2070&auto=format&fit=crop"
          fill
          className="object-cover"
          alt="Gure Bakes Artisanal Pastries"
          priority
          referrerPolicy="no-referrer"
        />
      </motion.div>
    </div>
  );
}
