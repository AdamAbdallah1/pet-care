import { useEffect, useState } from 'react';

const CustomCursor = () => {
  const [pos, setPos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    let rafId;
    const move = (e) => {
      rafId = requestAnimationFrame(() => {
        setPos({ x: e.clientX, y: e.clientY });
      });
    };
    window.addEventListener('mousemove', move);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', move);
    };
  }, []);

  return (
    <div
      className="fixed top-0 left-0 w-4 h-4 bg-[#2D5A27] rounded-full pointer-events-none z-[9999] transition-transform duration-75 ease-out mix-blend-difference hidden lg:block"
      style={{ transform: `translate3d(${pos.x}px, ${pos.y}px, 0)` }}
    />
  );
};

export default CustomCursor;
