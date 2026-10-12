'use client'
import { useEffect, useRef } from 'react';

export function CursorTrail() {
  const dotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Skip on touch devices
    if (window.matchMedia('(pointer: coarse)').matches) return;

    let raf = 0;
    let x = 0;
    let y = 0;
    let cx = 0;
    let cy = 0;
    let hideTimer: ReturnType<typeof setTimeout>;

    const tick = () => {
      cx += (x - cx) * 0.2;
      cy += (y - cy) * 0.2;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${cx - 12}px, ${cy - 12}px, 0)`;
      }
      raf = requestAnimationFrame(tick);
    };

    const onMove = (e: MouseEvent) => {
      x = e.clientX;
      y = e.clientY;
      if (dotRef.current) dotRef.current.style.opacity = '1';
      if (!raf) raf = requestAnimationFrame(tick);
      clearTimeout(hideTimer);
      hideTimer = setTimeout(() => {
        if (dotRef.current) dotRef.current.style.opacity = '0';
        cancelAnimationFrame(raf);
        raf = 0;
      }, 400);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    return () => {
      window.removeEventListener('mousemove', onMove);
      cancelAnimationFrame(raf);
      clearTimeout(hideTimer);
    };
  }, []);

  return (
    <div
      ref={dotRef}
      className="fixed top-0 left-0 w-6 h-6 rounded-full pointer-events-none z-30 bg-gradient-to-r from-cyan-400/40 to-blue-400/40 blur-sm opacity-0 transition-opacity duration-300 will-change-transform"
    />
  );
}
