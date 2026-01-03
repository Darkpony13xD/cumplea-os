
import React from 'react';

interface BalloonProps {
  color: string;
  left: string;
  delay: string;
}

const Balloon: React.FC<BalloonProps> = ({ color, left, delay }) => {
  return (
    <div 
      className="absolute bottom-[-100px] animate-float opacity-40 hover:opacity-100 transition-opacity"
      style={{ 
        left, 
        animationDelay: delay,
        animationDuration: `${Math.random() * 5 + 10}s`
      }}
    >
      <div 
        className="w-20 h-24 rounded-full relative"
        style={{ backgroundColor: color }}
      >
        <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 border-l-[10px] border-l-transparent border-r-[10px] border-r-transparent border-b-[15px]" style={{ borderBottomColor: color }}></div>
        <div className="absolute -bottom-20 left-1/2 -translate-x-1/2 w-0.5 h-20 bg-slate-300"></div>
      </div>
      <style>{`
        @keyframes float {
          0% { transform: translateY(0) rotate(0deg); }
          100% { transform: translateY(-120vh) rotate(20deg); }
        }
      `}</style>
    </div>
  );
};

export default Balloon;
