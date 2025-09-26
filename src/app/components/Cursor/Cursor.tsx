'use client'
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

interface TrailPoint {
  x: number;
  y: number;
  id: number;
}

export function CursorTrail() {
  const [trail, setTrail] = useState<TrailPoint[]>([]);
  const [isMoving, setIsMoving] = useState(false);

  useEffect(() => {
    let timeoutId: NodeJS.Timeout;

    const handleMouseMove = (e: MouseEvent) => {
      setIsMoving(true);
      clearTimeout(timeoutId);
      
      const newPoint: TrailPoint = {
        x: e.clientX,
        y: e.clientY,
        id: Date.now(),
      };

      setTrail(prev => [...prev.slice(-8), newPoint]);

      timeoutId = setTimeout(() => {
        setIsMoving(false);
      }, 100);
    };

    window.addEventListener('mousemove', handleMouseMove);
    
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      clearTimeout(timeoutId);
    };
  }, []);

  // Clean up old trail points
  useEffect(() => {
    const interval = setInterval(() => {
      setTrail(prev => prev.filter(point => Date.now() - point.id < 1000));
    }, 50);

    return () => clearInterval(interval);
  }, []);

  if (!isMoving || trail.length === 0) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-30">
      {trail.map((point, index) => (
        <motion.div
          key={point.id}
          className="absolute w-4 h-4 bg-gradient-to-r from-blue-400/40 to-purple-400/40 rounded-full blur-sm"
          style={{
            left: point.x - 8,
            top: point.y - 8,
          }}
          initial={{ scale: 1, opacity: 0.8 }}
          animate={{ 
            scale: 0,
            opacity: 0,
          }}
          transition={{ 
            duration: 0.8,
            delay: index * 0.05,
            ease: "easeOut"
          }}
        />
      ))}
    </div>
  );
}