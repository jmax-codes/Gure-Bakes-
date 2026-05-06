'use client';
import React from 'react';
import { motion, Variants } from 'motion/react';
import { Heart, Star, Coffee } from 'lucide-react';

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.3
    }
  }
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 50 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.8, ease: "easeOut" }
  }
};

export default function Features() {
  return (
    <div className="w-full flex justify-center py-20 md:py-32 bg-gure-cream overflow-hidden">
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="max-w-7xl w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12 lg:gap-16 px-6 md:px-8"
      >
        
        <motion.div variants={itemVariants} className="flex flex-col items-start gap-4">
          <div className="w-16 h-16 relative flex items-center justify-center text-gure-gold mb-4">
            <Heart size={48} strokeWidth={1} />
          </div>
          <h6 className="font-sans font-bold text-sm tracking-widest text-gure-darkbrown uppercase mt-4">Handcrafted with Love</h6>
          <p className="font-sans text-gure-brown text-base leading-relaxed">
            With patience and a generous dose of passion, we bake goodness every day. Our bread isn&apos;t just food, it&apos;s a testament to our artisanal roots.
          </p>
        </motion.div>

        <motion.div variants={itemVariants} className="flex flex-col items-start gap-4">
          <div className="w-16 h-16 relative flex items-center justify-center text-gure-gold mb-4">
            <Star size={48} strokeWidth={1} />
          </div>
          <h6 className="font-sans font-bold text-sm tracking-widest text-gure-darkbrown uppercase mt-4">Premium Quality</h6>
          <p className="font-sans text-gure-brown text-base leading-relaxed">
            Our sweet creations are little works of art that capture the heart and palate. Every bite is a journey into a world of delicacies prepared with care.
          </p>
        </motion.div>

        <motion.div variants={itemVariants} className="flex flex-col items-start gap-4">
          <div className="w-16 h-16 relative flex items-center justify-center text-gure-gold mb-4">
            <Coffee size={48} strokeWidth={1} />
          </div>
          <h6 className="font-sans font-bold text-sm tracking-widest text-gure-darkbrown uppercase mt-4">Warm Experience</h6>
          <p className="font-sans text-gure-brown text-base leading-relaxed">
            Beyond the comforting aroma of baked goods, we offer a welcoming refuge where a smile is always at home. Step in, relax, and make the moment yours.
          </p>
        </motion.div>

      </motion.div>
    </div>
  );
}
