'use client';

import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, type MotionValue } from 'framer-motion';

export type CubeDirection =
  | 'left-to-right'
  | 'right-to-left'
  | 'bottom-to-top'
  | 'top-to-bottom';

interface HeroCubeProps {
  images: string[];
  direction: CubeDirection;
  intervalMs?: number;
  initialDelayMs?: number;
  bgPosition?: string;
  parallaxY?: MotionValue<number>;
}

/**
 * Renders a 3D cube-rotating background image carousel for a hero collage card.
 */
export default function HeroCube({
  images,
  direction,
  intervalMs = 4500,
  initialDelayMs = 0,
  bgPosition = 'bg-center',
  parallaxY,
}: HeroCubeProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [size, setSize] = useState({ width: 600, height: 500 });

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const updateSize = () => {
      const rect = el.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        setSize({ width: rect.width, height: rect.height });
      }
    };

    updateSize();
    const observer = new ResizeObserver(updateSize);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (images.length <= 1) return;

    let intervalId: ReturnType<typeof setInterval> | undefined;
    const delayId = setTimeout(() => {
      setIndex((prev) => (prev + 1) % images.length);
      intervalId = setInterval(() => {
        setIndex((prev) => (prev + 1) % images.length);
      }, intervalMs);
    }, initialDelayMs + intervalMs);

    return () => {
      clearTimeout(delayId);
      if (intervalId) clearInterval(intervalId);
    };
  }, [images.length, intervalMs, initialDelayMs]);

  const isHorizontal = direction === 'left-to-right' || direction === 'right-to-left';
  const depth = (isHorizontal ? size.width : size.height) / 2;
  const origin = `50% 50% -${depth}px`;

  const getVariants = () => {
    switch (direction) {
      case 'left-to-right':
        return {
          enter: { rotateY: -90, opacity: 0.85 },
          center: { rotateY: 0, opacity: 1 },
          exit: { rotateY: 90, opacity: 0.85 },
        };
      case 'right-to-left':
        return {
          enter: { rotateY: 90, opacity: 0.85 },
          center: { rotateY: 0, opacity: 1 },
          exit: { rotateY: -90, opacity: 0.85 },
        };
      case 'bottom-to-top':
        return {
          enter: { rotateX: -90, opacity: 0.85 },
          center: { rotateX: 0, opacity: 1 },
          exit: { rotateX: 90, opacity: 0.85 },
        };
      case 'top-to-bottom':
        return {
          enter: { rotateX: 90, opacity: 0.85 },
          center: { rotateX: 0, opacity: 1 },
          exit: { rotateX: -90, opacity: 0.85 },
        };
    }
  };

  const variants = getVariants();

  return (
    <div
      ref={containerRef}
      style={{ perspective: 1400 }}
      className="absolute inset-0"
    >
      <div className="relative h-full w-full" style={{ transformStyle: 'preserve-3d' }}>
        <AnimatePresence initial={false} mode="sync">
          <motion.div
            key={index}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{
              duration: 0.95,
              ease: [0.22, 1, 0.36, 1],
            }}
            style={{
              transformOrigin: origin,
              backfaceVisibility: 'hidden',
              transformStyle: 'preserve-3d',
              backgroundImage: `url('${images[index]}')`,
            }}
            className={`absolute inset-0 bg-cover ${bgPosition} transition-transform duration-1000 group-hover:scale-105`}
          />
        </AnimatePresence>
      </div>
    </div>
  );
}

