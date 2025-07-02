import React, { useEffect, useState } from 'react';
import './ModernCursor.css';

export const ModernCursor = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const updateMousePosition = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    const handleMouseEnter = () => setIsHovered(true);
    const handleMouseLeave = () => setIsHovered(false);

    // Add event listeners for interactive elements
    const interactiveElements = document.querySelectorAll('button, a, .hover-cursor');
    
    window.addEventListener('mousemove', updateMousePosition);
    
    interactiveElements.forEach(el => {
      el.addEventListener('mouseenter', handleMouseEnter);
      el.addEventListener('mouseleave', handleMouseLeave);
    });

    return () => {
      window.removeEventListener('mousemove', updateMousePosition);
      interactiveElements.forEach(el => {
        el.removeEventListener('mouseenter', handleMouseEnter);
        el.removeEventListener('mouseleave', handleMouseLeave);
      });
    };
  }, []);

  return (
    <>
      <div
        className={`modern-cursor-main fixed pointer-events-none z-50 transition-all duration-200 ${
          isHovered ? 'scale-150' : 'scale-100'
        }`}
        style={{
          // @ts-expect-error
          '--cursor-x': `${mousePosition.x - 8}px`,
          '--cursor-y': `${mousePosition.y - 8}px`,
        }}
      >
        <div className="w-4 h-4 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full opacity-80"></div>
      </div>
      
      {/* Trailing cursor */}
      <div
        className="modern-cursor-trail fixed pointer-events-none z-40 transition-all duration-500"
        style={{
          // @ts-expect-error
          '--cursor-x': `${mousePosition.x - 16}px`,
          '--cursor-y': `${mousePosition.y - 16}px`,
        }}
      >
        <div className={`w-8 h-8 border-2 border-blue-400 rounded-full ${
          isHovered ? 'scale-200 border-purple-400' : 'scale-100'
        } transition-all duration-300`}></div>
      </div>
    </>
  );
};
