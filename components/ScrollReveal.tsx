'use client';

import { motion, HTMLMotionProps } from 'motion/react';
import { ReactNode } from 'react';

interface ScrollRevealProps extends HTMLMotionProps<"div"> {
  children: ReactNode;
  animation?: 'fade' | 'slide-up' | 'slide-left' | 'slide-right' | 'scale';
  delay?: number;
  duration?: number;
}

export default function ScrollReveal({ 
  children, 
  animation = 'slide-up', 
  delay = 0, 
  duration = 0.6,
  className,
  ...props 
}: ScrollRevealProps) {
  
  const variants = {
    hidden: {
      opacity: 0,
      y: animation === 'slide-up' ? 30 : 0,
      x: animation === 'slide-left' ? -30 : animation === 'slide-right' ? 30 : 0,
      scale: animation === 'scale' ? 0.9 : 1,
    },
    visible: {
      opacity: 1,
      y: 0,
      x: 0,
      scale: 1,
      transition: {
        duration,
        delay,
        ease: 'easeOut' as const
      }
    }
  };

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-50px" }}
      variants={variants}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
}
