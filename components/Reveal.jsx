'use client';
import { useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';

const ease = [0.22, 1, 0.36, 1];

const variants = {
  'fade-up': {
    hidden: { opacity: 0, y: 26 },
    visible: { opacity: 1, y: 0 },
  },
  'slide-left': {
    hidden: { opacity: 0, x: -34 },
    visible: { opacity: 1, x: 0 },
  },
  'slide-right': {
    hidden: { opacity: 0, x: 34 },
    visible: { opacity: 1, x: 0 },
  },
  'scale-up': {
    hidden: { opacity: 0, scale: 0.97 },
    visible: { opacity: 1, scale: 1 },
  },
};

const staggerParent = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.09, delayChildren: 0.04 } },
};

const staggerChild = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0 },
};

function useReveal(margin = '-64px') {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin });
  const reduced = useReducedMotion();
  return { ref, inView, reduced };
}

export function Reveal({ variant = 'fade-up', delay = 0, duration = 0.62, className, children }) {
  const { ref, inView, reduced } = useReveal();
  return (
    <motion.div
      ref={ref}
      className={className}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      variants={reduced ? {} : variants[variant]}
      transition={{ duration: reduced ? 0 : duration, delay, ease }}
    >
      {children}
    </motion.div>
  );
}

export function RevealStagger({ className, children }) {
  const { ref, inView, reduced } = useReveal();
  return (
    <motion.div
      ref={ref}
      className={className}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      variants={reduced ? {} : staggerParent}
    >
      {children}
    </motion.div>
  );
}

export function RevealItem({ className, children }) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={className}
      variants={reduced ? {} : staggerChild}
      transition={{ duration: 0.52, ease }}
    >
      {children}
    </motion.div>
  );
}
