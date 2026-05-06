'use client';
import React from 'react';
import { motion } from 'motion/react';
import Image from 'next/image';

const breads = [
  {
    src: "https://images.unsplash.com/photo-1549931319-a545dcf3bc73?w=400&q=80",
    alt: "Bread Roll",
    className: "w-[120px] h-[120px] md:w-[200px] md:h-[200px] rounded-full top-[15%] left-[10%] md:left-[20%]",
    animate: { y: [0, -20, 0], rotate: [0, 5, 0] },
    transition: { duration: 4, repeat: Infinity, ease: "easeInOut" as const }
  },
  {
    src: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400&q=80",
    alt: "Croissant",
    className: "w-[150px] h-[100px] md:w-[250px] md:h-[180px] rounded-3xl top-[60%] left-[5%] md:left-[15%]",
    animate: { y: [0, 15, 0], rotate: [-10, -5, -10] },
    transition: { duration: 5, repeat: Infinity, ease: "easeInOut" as const, delay: 1 }
  },
  {
    src: "https://images.unsplash.com/photo-1551024601-bec78aea704b?w=400&q=80",
    alt: "Pastry",
    className: "w-[130px] h-[130px] md:w-[220px] md:h-[220px] rounded-[40px] top-[20%] right-[10%] md:right-[20%]",
    animate: { y: [0, -15, 0], rotate: [10, 15, 10] },
    transition: { duration: 6, repeat: Infinity, ease: "easeInOut" as const, delay: 2 }
  },
  {
    src: "https://images.unsplash.com/photo-1599882650047-98fa2021c54b?w=400&q=80",
    alt: "Sliced Bread",
    className: "w-[140px] h-[140px] md:w-[240px] md:h-[240px] rounded-full top-[55%] right-[5%] md:right-[15%]",
    animate: { y: [0, 20, 0], rotate: [0, -5, 0] },
    transition: { duration: 4.5, repeat: Infinity, ease: "easeInOut" as const, delay: 0.5 }
  }
];

export default function FloatingBreads() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {breads.map((bread, i) => (
        <motion.div
          key={i}
          className={`absolute drop-shadow-2xl mix-blend-multiply opacity-80 ${bread.className}`}
          animate={bread.animate}
          transition={bread.transition}
        >
          <Image
            src={bread.src}
            fill
            alt={bread.alt}
            className="object-cover rounded-inherit mask-image-circle"
            style={{ borderRadius: 'inherit' }}
            referrerPolicy="no-referrer"
          />
        </motion.div>
      ))}
    </div>
  );
}
