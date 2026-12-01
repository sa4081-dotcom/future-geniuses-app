import { Stage } from '../types/quiz';
import { CreatorFooter } from './CreatorFooter';

interface SplashScreenProps {
  selectedStage: Stage | null;
  onSelectStage: (stage: Stage) => void;
  onStart: () => void;
}

export function SplashScreen({ selectedStage, onSelectStage, onStart }: SplashScreenProps) {
  return (
    <div className="min-h-screen flex flex-col justify-between bg-gradient-to-br from-violet-100 via-sky-100 to-pink-100 text-slate-900 px-4 py-6 sm:px-6 sm:py-10">
      <div aria-hidden="true" className="h-2" />

      <main className="w-full max-w-2xl mx-auto">
        <div className="bg-white border-2 border-white/90 rounded-3xl shadow-xl shadow-indigo-500/10 p-6 sm:p-10 text-center">
          {/* Cheerful Trophy Crest with Golden Sparkle */}
          <div className="mx-auto mb-5 w-22 h-22 sm:w-24 sm:h-24 rounded-3xl bg-gradient-to-br from-amber-100 via-yellow-50 to-orange-100 border-2 border-amber-200 shadow-md shadow-amber-400/20 flex items-center justify-center">
            <svg
              viewBox="0 0 64 64"
              className="w-13 h-13 sm:w-14 sm:h-14"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M20 14H44V28C44 35.18 38.63 41 32 41C25.37 41 20 35.18 20 28V14Z"
                fill="#F59E0B"
                stroke="#B45309"
                strokeWidth="2.5"
                strokeLinejoin="round"
              />
              <path
                d="M20 18H13C13 25 16 29 20 29"
                stroke="#EA580C"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              <path
                d="M44 18H51C51 25 48 29 44 29"
                stroke="#EA580C"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              <path d="M32 41V50" stroke="#B45309" strokeWidth="3" strokeLinecap="round" />
              <rect x="22" y="50" width="20" height="5" rx="2.5" fill="#2563EB" />
              <path
                d="M32 19L34.2 23.6L39.2 24.3L35.6 27.8L36.5 32.8L32 30.4L27.5 32.8L28.4 27.8L24.8 24.3L29.8 23.6L32 19Z"
                fill="#FEF9C3"
              />
            </svg>
          </div>

          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight mb-3 py-1 bg-gradient-to-l from-amber-500 via-orange-500 to-yellow-500 bg-clip-text text-transparent drop-shadow-xs">
            عباقرة المستقبل
          </h1>

          <div className="mb-7 space-y-1">
            <p className="font-display text-xl sm:text-2xl lg:text-[1.7rem] font-extrabold text-indigo-900 leading-snug">
              متوسطة الأمير ماجد وابتدائية ابن النفيس
            </p>
            <p className="font-display text-lg sm:text-xl lg:text-2xl font-bold text-sky-700">
              محافظة القنفذة
            </p>
          </div>

          {/* Stage Selection */}
          <div className="mb-7">
            <p className="text-base sm:text-lg font-bold text-indigo-900 mb-3">
              اختر المرحلة الدراسية
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
              <button
                type="button"
                onClick={() => onSelectStage('elementary')}
                aria-pressed={selectedStage === 'elementary'}
                className={`min-h-[74px] sm:min-h-[86px] rounded-2xl border-2 px-6 py-4 text-2xl font-display font-extrabold transition-all duration-150 cursor-pointer flex items-center justify-center gap-3 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-emerald-300 ${
                  selectedStage === 'elementary'
                    ? 'bg-gradient-to-l from-emerald-400 to-green-500 text-white border-emerald-600 shadow-lg shadow-emerald-500/35 ring-2 ring-emerald-300 scale-[1.02]'
                    : 'bg-emerald-50 text-emerald-800 border-emerald-300 hover:bg-emerald-100'
                }`}
              >
                <span>ابتدائية</span>
              </button>

              <button
                type="button"
                onClick={() => onSelectStage('middle')}
                aria-pressed={selectedStage === 'middle'}
                className={`min-h-[74px] sm:min-h-[86px] rounded-2xl border-2 px-6 py-4 text-2xl font-display font-extrabold transition-all duration-150 cursor-pointer flex items-center justify-center gap-3 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sky-300 ${
                  selectedStage === 'middle'
                    ? 'bg-gradient-to-l from-sky-500 to-blue-600 text-white border-blue-700 shadow-lg shadow-blue-500/35 ring-2 ring-sky-300 scale-[1.02]'
                    : 'bg-sky-50 text-sky-800 border-sky-300 hover:bg-sky-100'
                }`}
              >
                <span>متوسطة</span>
              </button>
            </div>
          </div>

          {/* Primary Start Button: Vibrant Orange + Yellow Gradient */}
          <button
            type="button"
            disabled={!selectedStage}
            onClick={onStart}
            className={`w-full min-h-[70px] sm:min-h-[76px] rounded-2xl px-8 py-4 text-2xl sm:text-3xl font-display font-extrabold transition-all duration-150 flex items-center justify-center gap-3 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-300 ${
              selectedStage
                ? 'bg-gradient-to-l from-orange-500 via-amber-400 to-yellow-400 hover:brightness-105 active:scale-[0.99] text-slate-950 border-2 border-orange-400 shadow-xl shadow-orange-400/35 cursor-pointer'
                : 'bg-amber-50 text-amber-300 border-2 border-amber-200 cursor-not-allowed'
            }`}
          >
            <span>ابدأ</span>
            <span aria-hidden="true">▶</span>
          </button>
        </div>
      </main>

      <CreatorFooter />
    </div>
  );
}
