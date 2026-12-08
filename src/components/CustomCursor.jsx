import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring, AnimatePresence } from 'framer-motion';
import { useStore } from '../context/StoreContext';
import './CustomCursor.css';

export default function CustomCursor() {
  const { cursorVariant, setCursorVariant } = useStore();
  const [isVisible, setIsVisible] = useState(false);
  const [isFinePointer, setIsFinePointer] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const springConfig = { damping: 28, stiffness: 420, mass: 0.45 };
  const x = useSpring(mouseX, springConfig);
  const y = useSpring(mouseY, springConfig);

  useEffect(() => {
    const mq = window.matchMedia('(pointer: fine)');
    setIsFinePointer(mq.matches);
    if (!mq.matches) return;

    document.documentElement.classList.add('has-custom-cursor');

    const handleMove = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!isVisible) setIsVisible(true);

      const target = e.target?.closest?.('[data-cursor]');
      const next = target ? target.getAttribute('data-cursor') : 'default';
      setCursorVariant(next || 'default');
    };

    const handleLeave = () => {
      setIsVisible(false);
      setCursorVariant('default');
    };

    const handleEnter = () => setIsVisible(true);

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    document.addEventListener('mouseenter', handleEnter);

    return () => {
      document.documentElement.classList.remove('has-custom-cursor');
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
      document.removeEventListener('mouseenter', handleEnter);
    };
  }, [mouseX, mouseY, isVisible, setCursorVariant]);

  if (!isFinePointer || !isVisible) return null;

  const isExpanded = cursorVariant === 'view' || cursorVariant === 'read';
  const size = isExpanded ? 68 : 12;

  return (
    <motion.div
      className={`custom-cursor custom-cursor--${cursorVariant}`}
      style={{
        x,
        y,
        translateX: '-50%',
        translateY: '-50%',
      }}
      animate={{
        width: size,
        height: size,
        scale: isExpanded ? 1 : 1,
      }}
      transition={{
        type: 'spring',
        stiffness: 380,
        damping: 26,
      }}
      aria-hidden="true"
    >
      <AnimatePresence mode="wait">
        {isExpanded && (
          <motion.span
            key={cursorVariant}
            className="custom-cursor__label"
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.7 }}
            transition={{ duration: 0.14 }}
          >
            {cursorVariant === 'view' ? 'VIEW' : 'READ'}
          </motion.span>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
