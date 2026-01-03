
import React from 'react';

const Confetti: React.FC = () => {
  const particles = Array.from({ length: 150 });
  const colors = ['#f43f5e', '#fb7185', '#fecdd3', '#ffffff', '#fbbf24', '#60a5fa'];

  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
      {particles.map((_, i) => {
        const size = Math.random() * 8 + 4;
        const color = colors[Math.floor(Math.random() * colors.length)];
        const left = Math.random() * 100;
        const delay = Math.random() * 3;
        const duration = Math.random() * 3 + 2;

        return (
          <div
            key={i}
            className="absolute top-[-20px] rounded-sm opacity-80"
            style={{
              width: `${size}px`,
              height: `${size}px`,
              backgroundColor: color,
              left: `${left}%`,
              animation: `fall ${duration}s linear ${delay}s infinite`,
              transform: `rotate(${Math.random() * 360}deg)`
            }}
          />
        );
      })}
      <style>{`
        @keyframes fall {
          0% { transform: translateY(0) rotate(0deg); opacity: 1; }
          100% { transform: translateY(100vh) rotate(720deg); opacity: 0; }
        }
      `}</style>
    </div>
  );
};

export default Confetti;
