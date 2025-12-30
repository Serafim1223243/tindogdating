
import React, { useState, useCallback } from 'react';
import Navbar from './components/Navbar';
import SwipeCard from './components/SwipeCard';
import MatchModal from './components/MatchModal';
import { DogProfile, Match, Gender } from './types';
import { MOCK_DOGS, LogoIcon } from './constants';

const USER_DOG: DogProfile = {
  id: 'user-0',
  name: 'Sparky',
  breed: 'Corgi',
  age: 2,
  gender: Gender.MALE,
  description: 'Владелец приложения! Ищу новых друзей для совместных прогулок.',
  image: 'https://images.unsplash.com/photo-1510771463140-7a736589fdb3?auto=format&fit=crop&q=80&w=800',
  location: 'Москва, РФ',
  ownerName: 'Admin'
};

function App() {
  const [activeTab, setActiveTab] = useState<'discovery' | 'matches'>('discovery');
  const [deck, setDeck] = useState<DogProfile[]>(MOCK_DOGS);
  const [matches, setMatches] = useState<Match[]>([]);
  const [latestMatch, setLatestMatch] = useState<DogProfile | null>(null);

  const handleSwipe = useCallback((direction: 'left' | 'right') => {
    const swipedDog = deck[0];
    if (!swipedDog) return;

    if (direction === 'right') {
      if (Math.random() > 0.4) {
        const newMatch: Match = {
          id: `match-${swipedDog.id}`,
          dog: swipedDog,
          timestamp: Date.now()
        };
        setMatches(prev => [newMatch, ...prev]);
        setLatestMatch(swipedDog);
      }
    }

    setDeck(prev => prev.slice(1));
  }, [deck]);

  const handleReset = () => {
    setDeck(MOCK_DOGS);
  };

  return (
    <div className="relative min-h-screen w-full bg-[#fdf2f2] flex flex-col">
      <Navbar 
        activeTab={activeTab} 
        onShowDiscovery={() => setActiveTab('discovery')} 
        onShowMatches={() => setActiveTab('matches')} 
      />

      <main className="flex-grow pt-20 pb-10 flex items-center justify-center overflow-hidden">
        {activeTab === 'discovery' ? (
          <div className="relative w-full max-w-[400px] h-[600px]">
            {deck.length > 0 ? (
              deck.slice(0, 3).reverse().map((dog, index) => {
                const isTop = index === (deck.length > 2 ? 2 : deck.length - 1);
                return (
                  <SwipeCard 
                    key={dog.id} 
                    dog={dog} 
                    onSwipe={handleSwipe} 
                    isTop={isTop}
                  />
                );
              })
            ) : (
              <div className="flex flex-col items-center justify-center h-full text-center space-y-4 px-8">
                <div className="w-32 h-32 bg-white rounded-full flex items-center justify-center mb-4 shadow-xl">
                  <LogoIcon size={80} />
                </div>
                <h3 className="text-2xl font-black text-gray-800 tracking-tight">Рядом никого не осталось</h3>
                <p className="text-gray-500 max-w-xs">Зайдите позже или измените настройки поиска на <b>tindog.ru</b></p>
                <button 
                  onClick={handleReset}
                  className="px-10 py-3 bg-gradient-to-r from-[#FF4100] to-[#FFB300] text-white font-bold rounded-full shadow-lg hover:scale-105 active:scale-95 transition-all"
                >
                  ОБНОВИТЬ СПИСОК
                </button>
              </div>
            )}
          </div>
        ) : (
          <div className="w-full max-w-4xl px-4 animate-in fade-in slide-in-from-bottom-4">
            <h2 className="text-4xl font-black text-gray-900 mb-8 px-2 tracking-tight">Ваши пары</h2>
            {matches.length === 0 ? (
              <div className="text-center py-20 bg-white rounded-3xl shadow-sm border border-gray-100 flex flex-col items-center">
                <div className="opacity-20 mb-6 grayscale">
                  <LogoIcon size={120} />
                </div>
                <p className="text-gray-400 text-xl font-bold">Пока нет совпадений. Листайте дальше!</p>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                {matches.map((match) => (
                  <div key={match.id} className="group relative bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all hover:-translate-y-1">
                    <div className="aspect-[4/5] relative">
                      <img 
                        src={match.dog.image} 
                        alt={match.dog.name} 
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end p-3 opacity-0 group-hover:opacity-100 transition-opacity">
                        <div className="text-white">
                          <p className="font-black text-lg">{match.dog.name}</p>
                          <p className="text-xs font-medium opacity-90">{match.dog.breed}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </main>

      {/* Action Buttons for Discovery */}
      {activeTab === 'discovery' && deck.length > 0 && (
        <div className="fixed bottom-16 left-1/2 -translate-x-1/2 flex items-center gap-6 z-40">
           <button 
             onClick={() => handleSwipe('left')}
             className="w-16 h-16 rounded-full bg-white shadow-xl flex items-center justify-center text-gray-400 border border-gray-100 hover:text-red-500 hover:scale-110 active:scale-95 transition-all"
           >
              <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                <path d="M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z" />
              </svg>
           </button>
           <button 
             onClick={() => handleSwipe('right')}
             className="w-20 h-20 rounded-full bg-gradient-to-r from-[#FF4100] to-[#FFB300] shadow-2xl flex items-center justify-center text-white hover:scale-110 active:scale-95 transition-all border-4 border-white/20"
           >
              <svg className="w-10 h-10" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12,21.35L10.55,20.03C5.4,15.36 2,12.27 2,8.5C2,5.41 4.41,3 7.5,3C9.24,3 10.91,3.81 12,5.08C13.09,3.81 14.76,3 16.5,3C19.59,3 22,5.41 22,8.5C22,12.27 18.6,15.36 13.45,20.03L12,21.35Z" />
              </svg>
           </button>
        </div>
      )}

      {/* Footer referencing the domain */}
      <footer className="w-full bg-white py-4 border-t border-gray-100 text-center z-10">
        <p className="text-gray-400 text-sm font-medium">
          © 2024 <span className="text-[#FF4100] font-bold">tindog.ru</span> — Официальная платформа для владельцев собак
        </p>
      </footer>

      {latestMatch && (
        <MatchModal 
          userDog={USER_DOG} 
          matchedDog={latestMatch} 
          onClose={() => setLatestMatch(null)} 
        />
      )}
    </div>
  );
}

export default App;
