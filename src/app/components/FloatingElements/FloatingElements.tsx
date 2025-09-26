'use client'
import { motion } from 'framer-motion';
import { Code, Palette, Zap, Rocket, Star, Heart } from 'lucide-react';

export function FloatingElements() {
  const elements = [
    { icon: Code, color: 'from-blue-400 to-cyan-400', delay: 0 },
    { icon: Palette, color: 'from-purple-400 to-pink-400', delay: 1 },
    { icon: Zap, color: 'from-yellow-400 to-orange-400', delay: 2 },
    { icon: Rocket, color: 'from-green-400 to-blue-400', delay: 3 },
    { icon: Star, color: 'from-pink-400 to-purple-400', delay: 4 },
    { icon: Heart, color: 'from-red-400 to-pink-400', delay: 5 },
  ];

  return (
    <div className="fixed inset-0 pointer-events-none z-20 overflow-hidden">
      {elements.map((element, index) => (
        <motion.div
          key={index}
          className={`absolute w-12 h-12 bg-gradient-to-r ${element.color} rounded-2xl flex items-center justify-center shadow-lg backdrop-blur-sm border border-white/10`}
          style={{
            left: `${10 + index * 15}%`,
            top: `${20 + (index % 3) * 25}%`,
          }}
          animate={{
            y: [-30, 30, -30],
            x: [-15, 15, -15],
            rotate: [0, 360],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 8 + index,
            repeat: Infinity,
            delay: element.delay,
            ease: "easeInOut",
          }}
        >
          <element.icon className="text-white" size={24} />
        </motion.div>
      ))}
      
      {/* Additional floating bubbles */}
      {[...Array(8)].map((_, i) => (
        <motion.div
          key={`bubble-${i}`}
          className="absolute w-6 h-6 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-full backdrop-blur-sm"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            y: [-50, 50, -50],
            x: [-25, 25, -25],
            scale: [1, 1.5, 1],
            opacity: [0.3, 0.8, 0.3],
          }}
          transition={{
            duration: 6 + i * 0.5,
            repeat: Infinity,
            delay: i * 0.3,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}