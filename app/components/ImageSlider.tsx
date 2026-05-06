'use client';
import Image from 'next/image';
import { useRef, useEffect, useState } from 'react';
import { motion, useScroll, useTransform, useVelocity, useAnimationFrame, useSpring } from 'motion/react';

export default function ImageSlider({ images }: { images: string[] }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start end", "end start"] });
  const xTransform = useTransform(scrollYProgress, [0, 1], ["0%", "-50%"]);

  return (
    <div ref={containerRef} className="w-full relative h-[600px] md:h-[800px] overflow-hidden py-10 flex items-center">
      <motion.div 
        className="flex gap-8 md:gap-16 px-[5vw]"
        style={{ x: xTransform }}
      >
        {/* Render twice for continuous illusion or just once with parallax */}
        {[...images, ...images].map((src, i) => (
          <motion.div 
            key={i} 
            className="relative flex-shrink-0 w-[60vw] md:w-[450px] h-[80vw] md:h-[600px] overflow-hidden rounded-xl"
            whileHover={{ scale: 0.98 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          >
            <Image
              src={src}
              fill
              className="object-cover hover:scale-110 transition-transform duration-1000 ease-out"
              alt={`Gallery image ${i + 1}`}
              referrerPolicy="no-referrer"
            />
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
