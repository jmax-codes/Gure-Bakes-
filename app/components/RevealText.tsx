'use client';
import { motion, useScroll, useTransform, MotionValue } from 'motion/react';
import { useRef } from 'react';

function Char({ char, progress, range, bg, fg }: { char: string, progress: MotionValue<number>, range: [number, number], bg: string, fg: string }) {
  const color = useTransform(progress, range, [bg, fg]);
  return <motion.span style={{ color }}>{char}</motion.span>;
}

export default function RevealText({ text, bg, fg, className }: { text: string, bg: string, fg: string, className?: string }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 70%", "start 30%"]
  });

  const words = text.split(" ");
  const totalChars = text.replace(/ /g, "").length;
  let globalCharIndex = 0;

  return (
    <h1 ref={ref} className={`reveal-type !text-center ${className || ''}`}>
      {words.map((word, wI) => (
        <span key={wI} className="inline-block mr-[0.25em]">
          {word.split("").map((char, cI) => {
            const start = globalCharIndex / totalChars;
            const end = start + (1 / totalChars);
            globalCharIndex++;
            return (
              <Char 
                key={cI} 
                char={char} 
                progress={scrollYProgress} 
                range={[start, end]} 
                bg={bg} 
                fg={fg} 
              />
            );
          })}
        </span>
      ))}
    </h1>
  );
}
