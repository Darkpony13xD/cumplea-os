import React, { useCallback, useEffect, useState } from 'react';
import { memories, wishes } from './constants';

import Balloon from './components/Balloon';
import Confetti from './components/Confetti';
import MemoryCard from './components/MemoryCard';

const App: React.FC = () => {
  const [showConfetti, setShowConfetti] = useState(false);
  const [giftOpened, setGiftOpened] = useState(false);
  const [activeTab, setActiveTab] = useState<'wishes' | 'memories'>('wishes');

  const handleGiftClick = () => {
    setGiftOpened(true);
    setShowConfetti(true);
    setTimeout(() => setShowConfetti(false), 5000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-pink-100 to-rose-200 text-slate-800 relative overflow-hidden">
      {showConfetti && <Confetti />}
      
      {/* Decorative Balloons */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden">
        <Balloon color="#fecdd3" left="10%" delay="0s" />
        <Balloon color="#fda4af" left="25%" delay="2s" />
        <Balloon color="#fb7185" left="70%" delay="1s" />
        <Balloon color="#f43f5e" left="85%" delay="3s" />
        <Balloon color="#ffe4e6" left="45%" delay="5s" />
      </div>

      {/* Hero Section */}
      <header className="relative z-10 flex flex-col items-center justify-center pt-20 pb-12 px-4 text-center">
        <div className="mb-6 animate-bounce">
          <span className="text-6xl md:text-8xl font-serif text-rose-500 drop-shadow-lg">25</span>
        </div>
        <h1 className="text-4xl md:text-6xl font-serif mb-4 text-slate-800">
          ¡Feliz Cumpleaños!
        </h1>
        <p className="text-xl md:text-2xl font-cursive text-rose-600 max-w-lg">
          Celebrando un cuarto de siglo de luz, risas y momentos inolvidables.
        </p>
      </header>

      {/* Gift Section */}
      <section className="relative z-10 flex flex-col items-center justify-center py-10">
        {!giftOpened ? (
          <button 
            onClick={handleGiftClick}
            className="group relative transform transition-all hover:scale-110 active:scale-95"
          >
            <div className="w-40 h-40 bg-rose-500 rounded-lg shadow-2xl flex items-center justify-center relative">
              <div className="absolute w-full h-4 bg-rose-300 top-1/2 -translate-y-1/2"></div>
              <div className="absolute h-full w-4 bg-rose-300 left-1/2 -translate-x-1/2"></div>
              <div className="absolute -top-6 text-4xl group-hover:animate-bounce">🎁</div>
            </div>
            <p className="mt-4 font-semibold text-rose-700 animate-pulse">¡Haz clic para tu sorpresa!</p>
          </button>
        ) : (
          <div className="max-w-2xl mx-4 p-8 glass rounded-3xl shadow-xl animate-in fade-in zoom-in duration-1000">
            <h2 className="text-3xl font-serif text-rose-700 mb-4 text-center">Tu Especial Mensaje</h2>
            <p className="text-lg leading-relaxed text-slate-700 italic text-center">
              "Muchas felicidades en tus 25 años. Que esta nueva etapa esté llena de aventuras, aprendizajes y momentos inolvidables. ¡A celebrar la vida y todo lo que está por venir! Sabes que te amo mucho y siempre estaré aquí para ti. Ojala este día sea tan especial como tú lo eres para mí."
            </p>
            <div className="mt-6 flex justify-center space-x-2">
              <span className="text-rose-400">✨</span>
              <span className="text-rose-400">💖</span>
              <span className="text-rose-400">✨</span>
            </div>
          </div>
        )}
      </section>

      {/* Tabs Section */}
      <main className="relative z-10 max-w-5xl mx-auto px-4 py-16">
        <div className="flex justify-center space-x-4 mb-12">
          <button 
            onClick={() => setActiveTab('wishes')}
            className={`px-6 py-2 rounded-full transition-all ${activeTab === 'wishes' ? 'bg-rose-500 text-white shadow-lg' : 'bg-white text-rose-500 hover:bg-rose-50'}`}
          >
            Deseos
          </button>
          <button 
            onClick={() => setActiveTab('memories')}
            className={`px-6 py-2 rounded-full transition-all ${activeTab === 'memories' ? 'bg-rose-500 text-white shadow-lg' : 'bg-white text-rose-500 hover:bg-rose-50'}`}
          >
            Recuerdos
          </button>
        </div>

        {activeTab === 'wishes' ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-in slide-in-from-bottom-10 duration-500">
            {wishes.map((wish, index) => (
              <div key={index} className="bg-white/80 p-6 rounded-2xl shadow-md hover:shadow-xl transition-shadow border-t-4 border-rose-300">
                <div className="text-3xl mb-3">{wish.icon}</div>
                <h3 className="font-bold text-slate-800 mb-2">{wish.title}</h3>
                <p className="text-slate-600 text-sm">{wish.content}</p>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 animate-in slide-in-from-bottom-10 duration-500">
            {memories.map((mem, index) => (
              <MemoryCard key={index} image={mem.image} label={mem.label} />
            ))}
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="relative z-10 text-center py-12 bg-white/30 backdrop-blur-sm">
        <p className="font-cursive text-2xl text-rose-600 mb-2">Con mucho cariño en tu día</p>
        <p className="text-slate-500 text-sm">© 2026 • Celebración de tus 25 Años</p>
      </footer>
    </div>
  );
};

export default App;
