'use client';

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChessKing, ChessKnight, ChessRook, ChessBishop } from 'lucide-react';

interface LoaderProps {
  loading: boolean;
}

const statusMessages = [
  'Setting up the board...',
  'Making your opening move...',
  'Polishing the gold...',
];

const pieces = [ChessRook, ChessKnight, ChessBishop, ChessKing];

export const Loader: React.FC<LoaderProps> = ({ loading }) => {
  const [statusIndex, setStatusIndex] = useState(0);

  useEffect(() => {
    if (!loading) return;
    const interval = setInterval(() => {
      setStatusIndex((prev) => (prev + 1) % statusMessages.length);
    }, 700);
    return () => clearInterval(interval);
  }, [loading]);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#070605] px-4 overflow-hidden"
          role="alert"
          aria-busy="true"
          aria-live="assertive"
        >
          <div className="absolute inset-0 chessboard-bg opacity-60 pointer-events-none" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[420px] h-[420px] rounded-full bg-[#d4af37]/15 blur-[110px] pointer-events-none" />

          <div className="relative flex flex-col items-center text-center max-w-md z-10">
            {/* Pulsing king */}
            <motion.div
              animate={{ scale: [1, 1.06, 1] }}
              transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
              className="w-28 h-28 md:w-32 md:h-32 rounded-full border border-[#d4af37]/40 bg-[#17130e] flex items-center justify-center shadow-[0_0_40px_rgba(212,175,55,0.35)] mb-8"
            >
              <ChessKing className="w-16 h-16 md:w-20 md:h-20 text-[#d4af37]" strokeWidth={1.4} />
            </motion.div>

            {/* Pieces hopping in sequence */}
            <div className="flex space-x-4 mb-6">
              {pieces.map((Piece, i) => (
                <motion.div
                  key={i}
                  animate={{ y: [0, -10, 0] }}
                  transition={{ repeat: Infinity, duration: 0.9, delay: i * 0.15, ease: 'easeInOut' }}
                >
                  <Piece className="w-5 h-5 text-[#e0ba7a]" strokeWidth={1.6} />
                </motion.div>
              ))}
            </div>

            <AnimatePresence mode="wait">
              <motion.p
                key={statusIndex}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.25 }}
                className="text-[#fcf6ba] font-serif tracking-[0.2em] uppercase text-xs sm:text-sm"
              >
                {statusMessages[statusIndex]}
              </motion.p>
            </AnimatePresence>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Loader;
