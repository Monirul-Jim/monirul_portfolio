'use client'
import { motion } from 'framer-motion';
import { useState, useEffect, useMemo } from 'react';

interface LoadingScreenProps {
  onLoadingComplete: () => void;
}

export function LoadingScreen({ onLoadingComplete }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(onLoadingComplete, 500);
          return 100;
        }
        return prev + 2;
      });
    }, 50);

    return () => clearInterval(timer);
  }, [onLoadingComplete]);

  const sparkles = useMemo(
    () =>
      [...Array(24)].map((_, i) => ({
        left: `${(i * 41.3) % 100}%`,
        top: `${(i * 67.7) % 100}%`,
        size: 1 + ((i * 7) % 3),
        duration: 2 + (i % 4),
        delay: (i % 6) * 0.3,
      })),
    []
  );

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed inset-0 z-50 bg-[#0a0a0a] flex items-center justify-center overflow-hidden"
    >
      {/* Ambient glow */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{ scale: [1, 1.2, 1], opacity: [0.25, 0.45, 0.25] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-1/3 left-1/3 w-96 h-96 -translate-x-1/2 -translate-y-1/2 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-full blur-3xl"
        />
        <motion.div
          animate={{ scale: [1.2, 1, 1.2], opacity: [0.15, 0.35, 0.15] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
          className="absolute bottom-1/3 right-1/3 w-80 h-80 translate-x-1/2 translate-y-1/2 bg-gradient-to-r from-cyan-500/15 to-blue-500/15 rounded-full blur-3xl"
        />

        {/* Twinkling sparkles */}
        {sparkles.map((s, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-white"
            style={{ left: s.left, top: s.top, width: s.size, height: s.size }}
            animate={{ opacity: [0.1, 0.9, 0.1] }}
            transition={{ duration: s.duration, repeat: Infinity, delay: s.delay, ease: 'easeInOut' }}
          />
        ))}
      </div>

      <div className="relative z-10 text-center px-6">
        {/* Rotating gradient ring with monogram */}
        <motion.div
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="relative w-28 h-28 mx-auto mb-8"
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
            className="absolute inset-0 rounded-full p-[2px]"
            style={{
              background:
                'conic-gradient(from 0deg, transparent 0%, rgba(96,165,250,0.9) 20%, transparent 35%, rgba(168,85,247,0.9) 55%, transparent 70%, rgba(34,211,238,0.9) 88%, transparent 100%)',
              WebkitMask:
                'radial-gradient(farthest-side, transparent calc(100% - 2px), #000 calc(100% - 2px))',
              mask: 'radial-gradient(farthest-side, transparent calc(100% - 2px), #000 calc(100% - 2px))',
            }}
          />
          <div className="absolute inset-2 rounded-full bg-[#0f1018] border border-white/10 flex items-center justify-center shadow-[0_0_40px_rgba(96,165,250,0.15)]">
            <span className="text-3xl font-semibold bg-gradient-to-r from-blue-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
              MJ
            </span>
          </div>
        </motion.div>

        {/* Name */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15 }}
        >
          <h1 className="text-3xl md:text-4xl font-semibold bg-gradient-to-r from-blue-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
            Monirul islam
          </h1>
          <p className="text-muted-foreground text-sm mt-2 tracking-[0.2em] uppercase">
            Full-Stack Developer
          </p>
        </motion.div>

        {/* Progress bar */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-10 w-72 mx-auto"
        >
          <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-blue-500 via-purple-500 to-cyan-500 rounded-full shadow-[0_0_12px_rgba(96,165,250,0.6)]"
              style={{ width: `${progress}%` }}
              transition={{ duration: 0.1 }}
            />
          </div>
          <div className="flex justify-between items-center mt-3 text-xs text-muted-foreground">
            <span className="tracking-wide">Loading experience</span>
            <span className="font-mono tabular-nums">{progress}%</span>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
