import { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import { Stage } from '../types/quiz';
import { getCachedDeviceCount, syncGlobalDeviceCount } from '../utils/deviceCounter';
import { CreatorFooter } from './CreatorFooter';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
}

interface SplashScreenProps {
  selectedStage: Stage | null;
  onSelectStage: (stage: Stage) => void;
  onStart: () => void;
}

export function SplashScreen({ selectedStage, onSelectStage, onStart }: SplashScreenProps) {
  const [showInstallModal, setShowInstallModal] = useState(false);
  const [showTeacherStatsModal, setShowTeacherStatsModal] = useState(false);
  const [isStandalone, setIsStandalone] = useState(false);
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [deviceCount, setDeviceCount] = useState<number | null>(() => getCachedDeviceCount());
  const tapCountRef = useRef(0);
  const lastTapRef = useRef(0);

  useEffect(() => {
    let mounted = true;
    syncGlobalDeviceCount().then((count) => {
      if (mounted && count !== null) {
        setDeviceCount(count);
      }
    });
    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    const standalone =
      window.matchMedia('(display-mode: standalone)').matches ||
      (window.navigator as unknown as { standalone?: boolean }).standalone === true;
    setIsStandalone(standalone);

    const handleBeforeInstall = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };
    const handleInstalled = () => {
      setIsStandalone(true);
      setDeferredPrompt(null);
      setShowInstallModal(false);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstall);
    window.addEventListener('appinstalled', handleInstalled);
    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstall);
      window.removeEventListener('appinstalled', handleInstalled);
    };
  }, []);

  const handleNativeInstall = async () => {
    if (!deferredPrompt) return;
    await deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === 'accepted') {
      setIsStandalone(true);
      setDeferredPrompt(null);
      setShowInstallModal(false);
    }
  };

  const handleSloganTap = () => {
    const now = Date.now();
    if (now - lastTapRef.current > 1800) {
      tapCountRef.current = 1;
    } else {
      tapCountRef.current += 1;
    }
    lastTapRef.current = now;

    if (tapCountRef.current >= 5) {
      tapCountRef.current = 0;
      setShowTeacherStatsModal(true);
      syncGlobalDeviceCount().then((count) => {
        if (count !== null) {
          setDeviceCount(count);
        }
      });
    }
  };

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

          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight mb-2 py-1 text-indigo-950">
            حصة الانتظار
          </h1>

          <p
            onClick={handleSloganTap}
            className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-wide mb-2 py-0.5 bg-gradient-to-l from-amber-500 via-yellow-500 to-amber-600 bg-clip-text text-transparent drop-shadow-xs select-none"
          >
            استثمرناها
          </p>

          <p className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight mb-4 py-0.5 bg-gradient-to-l from-amber-500 via-orange-500 to-yellow-500 bg-clip-text text-transparent drop-shadow-xs">
            عباقرة المستقبل
          </p>

          <div className="mb-5 space-y-1">
            <p className="font-display text-xl sm:text-2xl lg:text-[1.7rem] font-extrabold text-indigo-900 leading-snug">
              متوسطة الأمير ماجد وابتدائية ابن النفيس
            </p>
            <p className="font-display text-lg sm:text-xl lg:text-2xl font-bold text-sky-700">
              محافظة القنفذة
            </p>
          </div>

          {/* Add to Home Screen / Desktop PWA Button */}
          {!isStandalone && (
            <div className="mb-6">
              <button
                type="button"
                onClick={() => setShowInstallModal(true)}
                className="min-h-[46px] px-5 py-2.5 rounded-2xl border-2 border-violet-300 bg-violet-50 hover:bg-violet-100 text-violet-900 font-display text-base sm:text-lg font-bold transition-colors cursor-pointer inline-flex items-center justify-center gap-2 shadow-xs focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-violet-300"
              >
                <span>أضف التطبيق لسطح المكتب 📱</span>
              </button>
            </div>
          )}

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

      {/* Simple Install Instructions Modal */}
      {showInstallModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 backdrop-blur-xs p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="install-modal-title"
          onClick={() => setShowInstallModal(false)}
        >
          <div
            className="w-full max-w-md rounded-3xl bg-white border-2 border-violet-200 p-6 sm:p-7 shadow-2xl text-right"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3 mb-4 pb-3 border-b border-violet-100">
              <h2
                id="install-modal-title"
                className="font-display text-xl sm:text-2xl font-extrabold text-indigo-950"
              >
                أضف التطبيق لسطح المكتب 📱
              </h2>
              <button
                type="button"
                onClick={() => setShowInstallModal(false)}
                aria-label="إغلاق"
                className="w-10 h-10 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 flex items-center justify-center cursor-pointer transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4 text-base sm:text-lg leading-relaxed text-slate-800">
              <div className="rounded-2xl bg-sky-50 border border-sky-200 p-4">
                <p className="font-display font-extrabold text-sky-900 mb-1">للآيفون:</p>
                <p>
                  اضغط زر المشاركة ⬆️ في Safari، بعدين &quot;إضافة إلى الشاشة الرئيسية&quot; ثم
                  &quot;إضافة&quot;
                </p>
              </div>

              <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-4">
                <p className="font-display font-extrabold text-emerald-900 mb-1">للأندرويد:</p>
                <p>اضغط الثلاث نقاط ⋮، بعدين &quot;إضافة إلى الشاشة الرئيسية&quot;</p>
              </div>
            </div>

            {deferredPrompt && (
              <button
                type="button"
                onClick={handleNativeInstall}
                className="mt-4 w-full min-h-[50px] rounded-2xl bg-gradient-to-l from-orange-500 via-amber-400 to-yellow-400 text-slate-950 font-display text-lg font-extrabold border-2 border-orange-400 shadow-md cursor-pointer"
              >
                تثبيت التطبيق الآن
              </button>
            )}

            <button
              type="button"
              onClick={() => setShowInstallModal(false)}
              className="mt-4 w-full min-h-[48px] rounded-2xl bg-violet-100 hover:bg-violet-200 text-violet-950 font-display text-lg font-bold transition-colors cursor-pointer"
            >
              حسناً، فهمت
            </button>
          </div>
        </div>
      )}

      {/* Hidden Teacher-Only Stats Modal (opened via 5 rapid taps on 'استثمرناها') */}
      {showTeacherStatsModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 backdrop-blur-xs p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setShowTeacherStatsModal(false)}
        >
          <div
            className="w-full max-w-xs rounded-3xl bg-white border-2 border-indigo-200 p-6 shadow-2xl text-center"
            onClick={(e) => e.stopPropagation()}
          >
            <p className="font-display text-2xl font-extrabold text-indigo-950 tabular-nums mb-5">
              عدد الأجهزة: {deviceCount !== null ? deviceCount : '...'}
            </p>
            <button
              type="button"
              onClick={() => setShowTeacherStatsModal(false)}
              className="w-full min-h-[44px] rounded-2xl bg-indigo-100 hover:bg-indigo-200 text-indigo-950 font-display text-base font-bold transition-colors cursor-pointer"
            >
              إغلاق
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
