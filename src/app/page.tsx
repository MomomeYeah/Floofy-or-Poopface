'use client';

import { Instagram } from 'lucide-react';
import { useState } from 'react';
import { dogs, Dog } from '@/lib/data';
import { SwipeableCard } from '@/components/SwipeableCard';
import { ScoreBoard } from '@/components/ScoreBoard';
import { PoopFaceModal } from '@/components/PoopFaceModal';
import { AnimatePresence, motion } from 'framer-motion';
import { Pacifico } from 'next/font/google';
import Image from 'next/image';

const pacifico = Pacifico({
  weight: '400',
  subsets: ['latin'],
});

export default function Home() {
  const [gameStarted, setGameStarted] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [direction, setDirection] = useState<'left' | 'right' | null>(null);
  const [showModal, setShowModal] = useState(false);

  const currentDog = dogs[currentIndex];
  const isGameOver = currentIndex >= dogs.length;

  const handleSwipe = (dir: 'left' | 'right') => {
    if (isGameOver) return;

    // In this new logic, EVERY dog is a "poop_face".
    // Left = Poop Face (Correct)
    // Right = Floofy (Incorrect)

    if (dir === 'left') {
      // Correct guess (Poop Face)
      setScore(s => s + 1);
      setStreak(s => s + 1);
      setDirection(dir);

      setTimeout(() => {
        setCurrentIndex(prev => prev + 1);
        setDirection(null);
      }, 200);
    } else {
      // Incorrect guess (Floofy)
      setStreak(0);
      setDirection(dir);
      setShowModal(true);
    }
  };

  const handleModalContinue = () => {
    setShowModal(false);
    // Move to next card after closing modal
    setTimeout(() => {
      setCurrentIndex(prev => prev + 1);
      setDirection(null);
    }, 200);
  };

  const resetGame = () => {
    setCurrentIndex(0);
    setScore(0);
    setStreak(0);
  };

  const InstagramLink = () => (
    <a
      href="https://www.instagram.com/scoutscoutbarkitallout"
      target="_blank"
      rel="noopener noreferrer"
      className="mt-4 md:mt-8 flex items-center justify-center gap-2 text-sm font-medium text-slate-900 opacity-70 transition-opacity hover:opacity-100"
    >
      <Instagram className="h-5 w-5" />
      <span>@scoutscoutbarkitallout</span>
    </a>
  );

  if (!gameStarted) {
    return (
      <main
        className="flex min-h-screen flex-col items-center justify-center p-4 overflow-hidden bg-cover bg-center bg-no-repeat text-center"
        style={{ backgroundImage: "url('/background.png')" }}
      >
        <div className="w-full max-w-md rounded-3xl bg-white/90 p-6 md:p-8 shadow-2xl backdrop-blur-sm">
          <h1 className={`${pacifico.className} mb-4 text-4xl md:text-5xl text-slate-900`}>
            Floofy or Poop Face?
          </h1>
          <p className="mb-2 text-lg md:text-xl font-medium text-slate-700">
            Guess if Scout is Floofy or a Poop Face
          </p>
          <p className="mb-4 md:mb-8 text-xs md:text-sm text-slate-500">
            Swipe left for Poop Face and right for Floofy
          </p>

          <div className="flex justify-center mb-4 md:mb-8">
            <Image
              src="/instruction-card.png"
              alt="Instructions"
              width={300}
              height={300}
              className="object-contain w-48 h-48 md:w-auto md:h-auto"
              priority
            />
          </div>

          <button
            onClick={() => setGameStarted(true)}
            className="w-full rounded-full bg-slate-900 py-3 md:py-4 text-lg md:text-xl font-bold text-white transition-transform hover:scale-105 active:scale-95 shadow-lg"
          >
            Begin Game
          </button>
        </div>
        <InstagramLink />
      </main>
    );
  }

  return (
    <main
      className="flex min-h-screen flex-col items-center justify-center p-4 overflow-hidden bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: "url('/background.png')" }}
    >
      <PoopFaceModal isOpen={showModal} onContinue={handleModalContinue} />

      <div className="w-full max-w-md">
        <h1 className="mb-4 md:mb-6 text-center text-3xl md:text-4xl font-black text-slate-900 tracking-tighter drop-shadow-sm">
          <span className="text-green-600">Floofy</span> or <span className="text-red-600">Poop Face</span>?
        </h1>

        <ScoreBoard score={score} streak={streak} />

        <div className="relative h-[500px] md:h-[600px] w-full">
          <AnimatePresence>
            {!isGameOver && (
              <SwipeableCard
                key={currentDog.id}
                dog={currentDog}
                onSwipe={handleSwipe}
                active={!showModal} // Disable swiping while modal is open
              />
            )}
          </AnimatePresence>

          {isGameOver && (
            <div className="flex h-full w-full flex-col items-center justify-center rounded-3xl bg-white p-8 text-center shadow-xl">
              <h2 className="mb-4 text-3xl font-bold">Game Over!</h2>
              <p className="mb-8 text-xl">
                You scored <span className="font-bold text-green-600">{score}</span> out of {dogs.length}!
              </p>
              <button
                onClick={resetGame}
                className="rounded-full bg-slate-900 px-8 py-4 text-lg font-bold text-white transition-transform hover:scale-105 active:scale-95"
              >
                Play Again
              </button>
            </div>
          )}
        </div>
        <InstagramLink />
      </div>
    </main>
  );
}
