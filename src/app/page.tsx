'use client';

import React, { useState, useRef, useEffect } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import {
  ChessKing,
  ChessKnight,
  ChessRook,
  Crown,
  Award,
  CalendarDays,
  MapPin,
  RefreshCw,
  User,
  Users,
  AlertCircle,
} from 'lucide-react';

import {
  participantSchema,
  ParticipantFormInput,
  ParticipantFormValues,
  CATEGORIES,
  getCategoryLabel,
} from '@/lib/validation';
import { useWindowSize } from '@/hooks/useWindowSize';
import { Loader } from '@/components/ui/loader';
import {
  CertificateTemplate,
  CERTIFICATE_WIDTH,
  CERTIFICATE_HEIGHT,
} from '@/components/certificate/CertificateTemplate';
import { CertificateControls } from '@/components/certificate/CertificateControls';

export default function Home() {
  const [appState, setAppState] = useState<'landing' | 'loading' | 'certificate'>('landing');
  const [participant, setParticipant] = useState<ParticipantFormValues | null>(null);
  const printRef = useRef<HTMLDivElement>(null);
  const { width } = useWindowSize();

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<ParticipantFormInput, unknown, ParticipantFormValues>({
    resolver: zodResolver(participantSchema),
    defaultValues: { name: '' },
  });

  const selectedCategory = useWatch({ control, name: 'category' });

  // Scale the certificate preview to fit the viewport.
  const padding = width < 480 ? 12 : width < 640 ? 20 : 32;
  const certificateScale = Math.min((width - padding) / CERTIFICATE_WIDTH, 1);
  const scaledHeight = CERTIFICATE_HEIGHT * certificateScale;

  const onSubmit = (data: ParticipantFormValues) => {
    setParticipant(data);
    setAppState('loading');
  };

  useEffect(() => {
    if (appState !== 'loading') return;

    const timer = setTimeout(() => {
      setAppState('certificate');
      setTimeout(() => {
        confetti({
          particleCount: 120,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#d4af37', '#fcf6ba', '#e0ba7a', '#ffffff', '#1a1a1a'],
        });
      }, 300);
    }, 1800);

    return () => clearTimeout(timer);
  }, [appState]);

  // Go back to the form with the previous details still filled in, so a typo is easy to fix.
  const handleEdit = () => {
    setParticipant(null);
    setAppState('landing');
  };

  return (
    <div className="flex-1 flex flex-col justify-between min-h-screen relative overflow-hidden bg-[#070605]">
      {/* Background: faint chessboard and a warm gold glow */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute inset-0 chessboard-bg" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#d4af37]/20 via-[#241d14]/30 to-transparent blur-3xl opacity-80" />
      </div>

      {/* HEADER */}
      <header className="relative z-20 w-full px-4 sm:px-10 py-3 sm:py-4 flex justify-between items-center border-b border-[#d4af37]/20 bg-[#070605]/85 backdrop-blur-xl shadow-lg">
        <div className="flex items-center space-x-3">
          <div className="p-1 rounded-xl bg-white/5 border border-[#d4af37]/20 shadow-md">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/RCSB-Logo.png" alt="Rotaract Club of Swarna Bengaluru logo" className="h-8 sm:h-11 object-contain" />
          </div>
          <span className="hidden sm:block text-[11px] uppercase tracking-[0.2em] font-semibold text-[#fcf6ba]/80 leading-tight">
            Rotaract Club of
            <br />
            Swarna Bengaluru
          </span>
        </div>

        <div className="flex items-center space-x-1.5 sm:space-x-2 bg-gradient-to-r from-[#17130e] to-[#241d14] text-[#fcf6ba] text-[10px] sm:text-xs font-bold uppercase tracking-widest px-3 sm:px-4 py-1.5 sm:py-2 rounded-full border border-[#d4af37]/30 shadow-[0_0_15px_rgba(212,175,55,0.15)]">
          <Crown className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#d4af37]" />
          <span>Edition 5</span>
        </div>
      </header>

      {/* MAIN */}
      <main className="relative z-10 flex-1 flex flex-col items-center justify-center py-8 sm:py-12 px-3 sm:px-4">
        <Loader loading={appState === 'loading'} />

        <AnimatePresence mode="wait">
          {/* LANDING */}
          {appState === 'landing' && (
            <motion.div
              key="landing"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              className="w-full max-w-2xl flex flex-col items-center text-center space-y-6 sm:space-y-9"
            >
              {/* Hero: king flanked by knight and rook */}
              <div className="relative flex items-end justify-center space-x-3 sm:space-x-5">
                <div className="absolute inset-0 bg-[#d4af37]/15 rounded-full blur-3xl scale-150 pointer-events-none" />
                <ChessKnight className="relative w-12 h-12 sm:w-16 sm:h-16 text-[#e0ba7a]/70 -scale-x-100" strokeWidth={1.3} />
                <motion.div
                  animate={{ y: [0, -6, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                  className="relative w-24 h-24 sm:w-32 sm:h-32 rounded-full border border-[#d4af37]/40 bg-[#17130e]/80 flex items-center justify-center shadow-[0_10px_40px_rgba(212,175,55,0.3)]"
                >
                  <ChessKing className="w-14 h-14 sm:w-20 sm:h-20 text-[#d4af37]" strokeWidth={1.3} />
                </motion.div>
                <ChessRook className="relative w-12 h-12 sm:w-16 sm:h-16 text-[#e0ba7a]/70" strokeWidth={1.3} />
              </div>

              {/* Title */}
              <div className="space-y-2 sm:space-y-3 max-w-xl">
                <p className="text-[11px] sm:text-xs uppercase font-bold tracking-[0.35em] text-[#e0ba7a]">
                  PHF Nagaprakash Memorial
                </p>
                <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-[0.08em] uppercase font-serif text-gold-gradient drop-shadow-md leading-tight">
                  Chess Tournament
                </h1>
                <div className="flex items-center justify-center space-x-3 w-56 sm:w-64 mx-auto pt-1">
                  <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-[#d4af37]" />
                  <span className="text-[11px] uppercase tracking-[0.3em] text-[#fcf6ba] font-semibold">Edition 5</span>
                  <div className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-[#d4af37]" />
                </div>
              </div>

              {/* Event details */}
              <div className="w-full glass-panel rounded-2xl p-4 sm:p-6 text-left space-y-4 relative overflow-hidden">
                <div className="absolute top-0 left-0 right-0 h-1 chess-strip opacity-60" />

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs sm:text-sm pt-1">
                  <div className="flex items-start space-x-2.5 p-3 rounded-xl bg-white/[0.03] border border-white/5">
                    <CalendarDays className="w-4 h-4 text-[#d4af37] mt-0.5 shrink-0" />
                    <div>
                      <span className="text-[10px] uppercase font-bold tracking-widest text-[#d4af37]/80 block">Date</span>
                      <p className="text-zinc-200 font-medium">Sunday, 13 Dec 2026</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-2.5 p-3 rounded-xl bg-white/[0.03] border border-white/5">
                    <MapPin className="w-4 h-4 text-[#d4af37] mt-0.5 shrink-0" />
                    <div>
                      <span className="text-[10px] uppercase font-bold tracking-widest text-[#d4af37]/80 block">Venue</span>
                      <p className="text-zinc-200 font-medium">Ramaiah Nursing College, Bengaluru</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-2.5 p-3 rounded-xl bg-white/[0.03] border border-white/5">
                    <Users className="w-4 h-4 text-[#d4af37] mt-0.5 shrink-0" />
                    <div>
                      <span className="text-[10px] uppercase font-bold tracking-widest text-[#d4af37]/80 block">Organised by</span>
                      <p className="text-zinc-200 font-medium">Rotaract Club of Swarna Bengaluru</p>
                    </div>
                  </div>
                </div>

                <p className="text-center text-zinc-300 text-xs sm:text-sm">
                  Thank you for playing! Enter your details to download your{' '}
                  <span className="text-[#d4af37] font-semibold">Certificate of Participation</span>.
                </p>
              </div>

              {/* Form */}
              <form
                onSubmit={handleSubmit(onSubmit)}
                className="w-full max-w-md glass-panel-gold p-5 sm:p-8 rounded-2xl sm:rounded-3xl space-y-5 sm:space-y-6 text-left"
                noValidate
              >
                {/* Name */}
                <div className="space-y-2">
                  <label
                    htmlFor="name"
                    className="text-[11px] sm:text-xs uppercase font-extrabold tracking-widest text-[#fcf6ba] flex items-center space-x-1.5"
                  >
                    <User className="w-4 h-4 text-[#d4af37]" />
                    <span>Full name (as it should appear)</span>
                  </label>
                  <input
                    id="name"
                    type="text"
                    autoComplete="name"
                    placeholder="e.g. Aarav Sharma"
                    aria-invalid={errors.name ? 'true' : 'false'}
                    aria-describedby={errors.name ? 'name-error' : undefined}
                    className={`w-full bg-[#070605]/80 text-white border ${
                      errors.name ? 'border-red-500/80 focus:border-red-500' : 'border-[#d4af37]/30 focus:border-[#d4af37]'
                    } px-4 py-3 sm:py-3.5 rounded-xl text-base font-semibold tracking-wide transition-all outline-none shadow-inner focus:shadow-[0_0_20px_rgba(212,175,55,0.2)]`}
                    {...register('name')}
                  />
                  {errors.name && (
                    <span id="name-error" className="text-red-400 text-xs font-semibold flex items-center">
                      <AlertCircle className="w-3.5 h-3.5 mr-1" />
                      {errors.name.message}
                    </span>
                  )}
                </div>

                {/* Category */}
                <fieldset className="space-y-2" aria-describedby={errors.category ? 'category-error' : undefined}>
                  <legend className="text-[11px] sm:text-xs uppercase font-extrabold tracking-widest text-[#fcf6ba] flex items-center space-x-1.5 mb-2">
                    <ChessKnight className="w-4 h-4 text-[#d4af37]" />
                    <span>Category you played in</span>
                  </legend>
                  <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
                    {CATEGORIES.map((c) => {
                      const active = selectedCategory === c.value;
                      return (
                        <label
                          key={c.value}
                          className={`relative cursor-pointer select-none rounded-xl border px-2 py-2.5 text-center transition-all ${
                            active
                              ? 'border-[#d4af37] bg-[#d4af37]/15 text-[#fcf6ba] shadow-[0_0_14px_rgba(212,175,55,0.3)]'
                              : 'border-[#d4af37]/25 bg-[#070605]/60 text-zinc-300 hover:border-[#d4af37]/60'
                          }`}
                        >
                          <input type="radio" value={c.value} className="sr-only" {...register('category')} />
                          <span className="block text-sm font-bold">{c.value === 'OPEN' ? 'Open' : c.value}</span>
                          <span className="block text-[10px] uppercase tracking-wider opacity-70">
                            {c.value === 'OPEN' ? 'All ages' : c.label}
                          </span>
                        </label>
                      );
                    })}
                  </div>
                  {errors.category && (
                    <span id="category-error" className="text-red-400 text-xs font-semibold flex items-center">
                      <AlertCircle className="w-3.5 h-3.5 mr-1" />
                      {errors.category.message}
                    </span>
                  )}
                </fieldset>

                {/* Submit */}
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full relative group overflow-hidden rounded-xl p-[2px] cursor-pointer animate-gold-glow shadow-xl"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-[#bf953f] via-[#fcf6ba] to-[#aa771c] opacity-90 group-hover:opacity-100 transition-opacity" />
                  <div className="relative flex items-center justify-center space-x-2.5 bg-gradient-to-r from-[#0f0d0a] via-[#241d14] to-[#0f0d0a] text-white py-3.5 sm:py-4 px-6 rounded-[10px] font-bold tracking-wider uppercase text-xs sm:text-sm">
                    <Award className="w-4 h-4 sm:w-5 sm:h-5 text-[#d4af37]" />
                    <span className="text-[#fcf6ba]">Get My Certificate</span>
                  </div>
                </motion.button>
              </form>

              <p className="text-[#d4af37]/70 font-serif italic text-xs tracking-wider">
                Playing for a good cause = double the win
              </p>
            </motion.div>
          )}

          {/* CERTIFICATE */}
          {appState === 'certificate' && participant && (
            <motion.div
              key="certificate"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ type: 'spring', damping: 25, stiffness: 120 }}
              className="w-full flex flex-col items-center"
            >
              <div className="text-center mb-4 sm:mb-5 space-y-1.5">
                <span className="block text-xs uppercase tracking-[0.15em] sm:tracking-[0.3em] font-bold text-[#d4af37] text-balance">
                  <ChessKing className="inline-block w-4 h-4 mr-1.5 align-[-3px]" />
                  Checkmate! Your certificate is ready
                </span>
                <p className="text-zinc-300 text-xs sm:text-sm max-w-sm mx-auto text-balance">
                  Check your name and category below, then download it as a PDF or image.
                </p>
              </div>

              <div
                className="w-full max-w-[1123px] flex items-center justify-center overflow-hidden rounded-xl shadow-2xl border-2 border-[#d4af37]/40 py-2 bg-[#070605]"
                style={{ height: `${scaledHeight + 16}px` }}
              >
                <CertificateTemplate
                  ref={printRef}
                  name={participant.name}
                  category={getCategoryLabel(participant.category)}
                  scale={certificateScale}
                />
              </div>

              <CertificateControls certificateRef={printRef} participantName={participant.name} />

              <motion.button
                onClick={handleEdit}
                whileHover={{ scale: 1.05 }}
                className="mt-6 flex items-center space-x-2 text-zinc-300 hover:text-[#fcf6ba] font-bold text-xs uppercase tracking-widest transition-colors py-2.5 px-5 rounded-full bg-[#17130e]/70 hover:bg-[#241d14] border border-[#d4af37]/30 shadow-md cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5 text-[#d4af37]" />
                <span>Edit details / make another</span>
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* FOOTER */}
      <footer className="relative z-20 w-full py-4 text-center border-t border-[#d4af37]/15 bg-[#070605] px-4">
        <span className="text-[10px] text-zinc-400 uppercase tracking-widest font-semibold block">
          PHF Nagaprakash Memorial Chess Tournament &copy; 2026 &bull; Rotaract Club of Swarna Bengaluru &bull; #13andthriving
        </span>
      </footer>
    </div>
  );
}
