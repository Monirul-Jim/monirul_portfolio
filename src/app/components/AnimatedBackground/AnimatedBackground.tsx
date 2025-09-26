'use client'

import { motion } from 'framer-motion';

export function AnimatedBackground() {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none">
      {/* Animated gradient mesh */}
      <div className="absolute inset-0">
        <motion.div
          className="absolute top-0 left-0 w-full h-full opacity-30"
          style={{
            background: `
              radial-gradient(circle at 20% 50%, rgba(59, 130, 246, 0.1) 0%, transparent 50%),
              radial-gradient(circle at 80% 20%, rgba(147, 51, 234, 0.1) 0%, transparent 50%),
              radial-gradient(circle at 40% 80%, rgba(6, 182, 212, 0.1) 0%, transparent 50%),
              radial-gradient(circle at 0% 0%, rgba(168, 85, 247, 0.05) 0%, transparent 50%),
              radial-gradient(circle at 80% 100%, rgba(34, 197, 94, 0.05) 0%, transparent 50%),
              radial-gradient(circle at 100% 50%, rgba(236, 72, 153, 0.05) 0%, transparent 50%)
            `
          }}
          animate={{
            background: [
              `
                radial-gradient(circle at 20% 50%, rgba(59, 130, 246, 0.1) 0%, transparent 50%),
                radial-gradient(circle at 80% 20%, rgba(147, 51, 234, 0.1) 0%, transparent 50%),
                radial-gradient(circle at 40% 80%, rgba(6, 182, 212, 0.1) 0%, transparent 50%),
                radial-gradient(circle at 0% 0%, rgba(168, 85, 247, 0.05) 0%, transparent 50%),
                radial-gradient(circle at 80% 100%, rgba(34, 197, 94, 0.05) 0%, transparent 50%),
                radial-gradient(circle at 100% 50%, rgba(236, 72, 153, 0.05) 0%, transparent 50%)
              `,
              `
                radial-gradient(circle at 80% 50%, rgba(59, 130, 246, 0.1) 0%, transparent 50%),
                radial-gradient(circle at 20% 80%, rgba(147, 51, 234, 0.1) 0%, transparent 50%),
                radial-gradient(circle at 60% 20%, rgba(6, 182, 212, 0.1) 0%, transparent 50%),
                radial-gradient(circle at 100% 100%, rgba(168, 85, 247, 0.05) 0%, transparent 50%),
                radial-gradient(circle at 20% 0%, rgba(34, 197, 94, 0.05) 0%, transparent 50%),
                radial-gradient(circle at 0% 50%, rgba(236, 72, 153, 0.05) 0%, transparent 50%)
              `,
              `
                radial-gradient(circle at 20% 50%, rgba(59, 130, 246, 0.1) 0%, transparent 50%),
                radial-gradient(circle at 80% 20%, rgba(147, 51, 234, 0.1) 0%, transparent 50%),
                radial-gradient(circle at 40% 80%, rgba(6, 182, 212, 0.1) 0%, transparent 50%),
                radial-gradient(circle at 0% 0%, rgba(168, 85, 247, 0.05) 0%, transparent 50%),
                radial-gradient(circle at 80% 100%, rgba(34, 197, 94, 0.05) 0%, transparent 50%),
                radial-gradient(circle at 100% 50%, rgba(236, 72, 153, 0.05) 0%, transparent 50%)
              `
            ]
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear"
          }}
        />
      </div>

      {/* Floating orbs */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full mix-blend-multiply filter blur-xl opacity-70"
          style={{
            background: `linear-gradient(45deg, 
              ${i % 3 === 0 ? 'rgba(59, 130, 246, 0.1)' : 
                i % 3 === 1 ? 'rgba(147, 51, 234, 0.1)' : 
                'rgba(6, 182, 212, 0.1)'}, 
              transparent)`,
            width: `${200 + i * 50}px`,
            height: `${200 + i * 50}px`,
            left: `${(i * 20) % 100}%`,
            top: `${(i * 30) % 100}%`,
          }}
          animate={{
            x: [0, 100, 0],
            y: [0, -100, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 15 + i * 2,
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 2,
          }}
        />
      ))}
    </div>
  );
}