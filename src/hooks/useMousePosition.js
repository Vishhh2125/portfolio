import { useEffect, useRef } from 'react';

export function useMousePosition() {
  const position = useRef({ x: 0, y: 0, normalX: 0, normalY: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      position.current = {
        x: e.clientX,
        y: e.clientY,
        normalX: (e.clientX / window.innerWidth) * 2 - 1,
        normalY: -(e.clientY / window.innerHeight) * 2 + 1,
      };
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return position;
}
