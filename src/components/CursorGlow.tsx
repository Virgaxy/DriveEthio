import React, { useEffect, useState } from 'react';

interface CursorGlowProps {
  isDarkMode: boolean;
}

export const CursorGlow: React.FC<CursorGlowProps> = ({ isDarkMode }) => {
  const [position, setPosition] = useState<{ x: number; y: number }>({ x: -200, y: -200 });
  const [isVisible, setIsVisible] = useState<boolean>(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [isVisible]);

  if (!isVisible) return null;

  return (
    <div
      className="fixed pointer-events-none z-[9999] transition-opacity duration-300 -translate-x-1/2 -translate-y-1/2 rounded-full"
      style={{
        left: `${position.x}px`,
        top: `${position.y}px`,
        width: '450px',
        height: '450px',
        background: isDarkMode
          ? 'radial-gradient(circle, rgba(16, 185, 129, 0.18) 0%, rgba(55, 65, 81, 0.12) 45%, rgba(0, 0, 0, 0) 70%)'
          : 'radial-gradient(circle, rgba(132, 204, 22, 0.28) 0%, rgba(120, 53, 15, 0.18) 45%, rgba(0, 0, 0, 0) 70%)',
        filter: 'blur(20px)',
        mixBlendMode: isDarkMode ? 'screen' : 'multiply',
      }}
    />
  );
};
