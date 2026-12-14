'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

interface StatTile {
  target: number;
  decimals?: number;
  suffix: string;
  label: string;
  description: string;
  accent: string;
}

const STAT_TILES: StatTile[] = [
  {
    target: 50,
    suffix: 'K+',
    label: 'Curated Drops Delivered',
    description: 'Limited-edition apparel & essentials shipped worldwide.',
    accent: 'from-primary/20 via-primary/5 to-transparent',
  },
  {
    target: 120,
    suffix: '+',
    label: 'Global Artisans',
    description: 'Independent ateliers & heritage workshops.',
    accent: 'from-amber-500/20 via-amber-500/5 to-transparent',
  },
  {
    target: 99.4,
    decimals: 1,
    suffix: '%',
    label: 'Craftsmanship Rating',
    description: 'Verified satisfaction across our member community.',
    accent: 'from-emerald-500/20 via-emerald-500/5 to-transparent',
  },
  {
    target: 24,
    suffix: 'H',
    label: 'Express Dispatch',
    description: 'Priority fulfillment from our studio to your door.',
    accent: 'from-sky-500/20 via-sky-500/5 to-transparent',
  },
];

function AnimatedCounter({
  target,
  decimals = 0,
  suffix,
  inView,
}: {
  target: number;
  decimals?: number;
  suffix: string;
  inView: boolean;
}) {
  const [display, setDisplay] = useState('0');

  useEffect(() => {
    if (!inView) return;

    const duration = 1800;
    const start = performance.now();
    let frameId: number;

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      // easeOutExpo
      const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      const current = target * eased;
      setDisplay(decimals > 0 ? current.toFixed(decimals) : Math.round(current).toString());

      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [inView, target, decimals]);

  return (
    <span className="tabular-nums">
      {display}
      {suffix}
    </span>
  );
}

/**
 * Counting-tile landing section showcasing key brand metrics with animated counters.
 */
export default function CountingTiles() {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: '-80px' });

  return (
    <section
      ref={sectionRef}
      className="relative mx-auto max-w-[1440px] px-4 md:px-6 py-20 md:py-32"
    >
      <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <span className="font-label-md text-primary uppercase tracking-[0.28em] mb-3 block">
            By The Numbers
          </span>
          <h2 className="font-display-sm text-on-surface text-3xl md:text-5xl">
            Built for Every Detail.
          </h2>
        </div>
        <Link
          href="/products"
          className="inline-flex items-center gap-2 self-start md:self-auto rounded-full border border-outline-variant/50 bg-surface px-6 py-3 font-label-md text-on-surface hover:border-primary hover:text-primary transition-colors"
        >
          Explore All Drops <ArrowUpRight className="w-4 h-4" />
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {STAT_TILES.map((tile, i) => (
          <motion.div
            key={tile.label}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="group relative overflow-hidden rounded-3xl border border-outline-variant/40 bg-surface p-8 transition-all duration-500 hover:-translate-y-1.5 hover:border-primary/50 hover:shadow-2xl"
          >
            <div
              className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${tile.accent} opacity-0 transition-opacity duration-500 group-hover:opacity-100`}
            />
            <div className="relative z-10 flex flex-col justify-between h-full gap-6">
              <div className="flex items-center justify-between">
                <span className="font-label-md text-xs uppercase tracking-widest text-on-surface-variant/70">
                  0{i + 1}
                </span>
                <span className="h-2 w-2 rounded-full bg-primary/70 group-hover:scale-125 transition-transform" />
              </div>

              <div>
                <div className="font-display-lg text-4xl md:text-5xl text-on-surface tracking-tight mb-3">
                  <AnimatedCounter
                    target={tile.target}
                    decimals={tile.decimals}
                    suffix={tile.suffix}
                    inView={inView}
                  />
                </div>
                <h3 className="font-body-md font-semibold text-on-surface mb-1.5">
                  {tile.label}
                </h3>
                <p className="font-body-sm text-on-surface-variant/80 leading-relaxed">
                  {tile.description}
                </p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

