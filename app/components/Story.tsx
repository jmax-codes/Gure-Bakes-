'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

const stories = [
  {
    chapter: "01",
    title: "The Beginning",
    content: (
      <>
        <p className="mb-4">It all started with a passion for quality ingredients and a dream of sharing joy, but destiny always demands patience...</p>
        <p>As a young baker, I had a thousand ideas. While working various jobs, I kept finding myself returning to the dough, refining recipes in my small kitchen. When the opportunity came to open a small shop in Tangerang, I knew it was time to bring Gure Bakes to life. Our bakery has since become my true calling.</p>
      </>
    )
  },
  {
    chapter: "02",
    title: "Crafting Experiences",
    content: (
      <>
        <p className="mb-4">When we laid the foundation of our first outlet, we made a bold choice. We decided not to cut corners, investing heavily in state-of-the-art ovens and sourcing only the finest ingredients.</p>
        <p>Even today, I see this chapter of the Gure Bakes story as a testament to our stubborn dedication to quality. We aren&apos;t just selling pastries; we are offering an experience of comfort and luxury in every bite.</p>
      </>
    )
  },
  {
    chapter: "03",
    title: "Gure Bakes Today",
    content: (
      <>
        <p className="mb-4">Gure Bakes has grown steadily, winning the hearts of the community with our signature salt bread and delicate pastries. The warm reception has been deeply humbling.</p>
        <p className="mb-4">Though our family has grown, my team and I still maintain a meticulous supervision in the bakery, ensuring that every batch meets our exacting standards.</p>
        <p>Gure Bakes is more than a bakery to me; it&apos;s a living story of passion, warmth, and the simple joy of sharing an exceptional treat.</p>
      </>
    )
  }
];

export default function Story() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="w-full bg-gure-brown py-20 md:py-32 px-6 md:px-8 flex justify-center text-gure-cream overflow-hidden">
      <div className="max-w-4xl w-full flex flex-col gap-12">
        
        <h2 className="font-serif text-[45px] sm:text-[60px] md:text-[100px] italic leading-tight whitespace-nowrap mb-8 md:mb-16 relative left-[-10%] md:left-0 text-gure-gold overflow-visible tracking-tighter">
          Our Story <span style={{ opacity: 0.6 }}>story </span><span style={{ opacity: 0.3 }}>story </span><span style={{ opacity: 0.1 }}>story </span>
        </h2>

        {stories.map((story, i) => (
          <div key={i} className="flex flex-col border-t border-gure-gold border-opacity-20 pt-6 md:pt-8 w-full">
            <h6 className="font-sans text-[12px] md:text-[14px] font-bold tracking-[1.5px] uppercase mb-6 md:mb-8 opacity-80 text-gure-offwhite">
              <span className="font-normal text-gure-caramel">CHAPTER</span> {story.chapter}
            </h6>
            
            <button 
              onClick={() => setOpenIndex(openIndex === i ? null : i)}
              className="w-full flex justify-between items-center text-left focus:outline-none mb-4 group"
            >
              <h4 className="font-serif text-2xl md:text-5xl transition-opacity group-hover:opacity-80 text-gure-cream">{story.title}</h4>
              <div className="w-6 h-6 md:w-8 md:h-8 rounded-full border border-gure-gold border-opacity-40 flex items-center justify-center shrink-0 ml-4 group-hover:scale-110 transition-transform">
                {openIndex === i ? (
                  <span className="text-xl leading-none mt-[-2px] text-gure-gold">-</span>
                ) : (
                  <span className="text-xl leading-none mt-[-2px] text-gure-gold">+</span>
                )}
              </div>
            </button>

            <AnimatePresence>
              {openIndex === i && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                  <div className="font-sans text-lg leading-relaxed max-w-2xl text-gure-offwhite opacity-90 pb-8 pt-4">
                    {story.content}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </div>
  );
}
