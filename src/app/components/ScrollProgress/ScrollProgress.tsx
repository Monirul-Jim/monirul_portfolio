'use client'
import { motion, useScroll, useSpring } from 'framer-motion';

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <>
      {/* Top progress bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-cyan-500 origin-left z-50"
        style={{ scaleX }}
      />
      
      {/* Side progress indicator */}
      <div className="fixed right-8 top-1/2 transform -translate-y-1/2 z-40 hidden lg:block">
        <div className="w-1 h-64 bg-gray-800 rounded-full overflow-hidden">
          <motion.div
            className="w-full bg-gradient-to-b from-blue-500 via-purple-500 to-cyan-500 rounded-full origin-top"
            style={{ scaleY: scrollYProgress }}
          />
        </div>
        <motion.div
          className="absolute -left-2 w-5 h-5 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full border-2 border-background shadow-lg"
          style={{ 
            top: useSpring(scrollYProgress, { stiffness: 100, damping: 30 }),
            y: '-50%'
          }}
          animate={{
            scale: [1, 1.2, 1],
            boxShadow: [
              '0 0 0 0 rgba(59, 130, 246, 0.7)',
              '0 0 0 10px rgba(59, 130, 246, 0)',
              '0 0 0 0 rgba(59, 130, 246, 0)'
            ]
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
          }}
        />
      </div>
    </>
  );
}