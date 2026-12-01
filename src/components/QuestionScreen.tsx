import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Check, Volume2, VolumeX, X } from 'lucide-react';
import { ALL_CATEGORIES } from '../data/categories';
import { CategoryId, QuestionRecord, Stage } from '../types/quiz';
import { CATEGORY_THEMES } from '../utils/categoryThemes';
import { soundEngine } from '../utils/soundEngine';
import { CreatorFooter } from './CreatorFooter';

interface QuestionScreenProps {
  stage: Stage;
  categoryId: CategoryId;
  questionNumber: number; // 1..15
  records: Record<string, QuestionRecord>;
  soundEnabled: boolean;
  onEnsureQuestionRecord: (key: string, correctAnswer: string, wrongs: [string, string]) => void;
  onRecordOutcome: (
    key: string,
    shuffledOptions: string[],
    selectedOption: string | null,
    outcome: 'correct' | 'wrong' | 'timed_out'
  ) => void;
  onChangeQuestionNumber: (nextNumber: number) => void;
  onBackToCategories: () => void;
  onToggleSound: () => void;
  onGoHome: () => void;
}

const TOTAL_SECONDS = 30;
const OPTION_LETTERS = ['أ', 'ب', 'ج'];
const LETTER_BADGE_COLORS = [
  'bg-sky-100 text-sky-800',
  'bg-violet-100 text-violet-800',
  'bg-amber-100 text-amber-900',
];

function shuffleOptions(correct: string, wrongs: [string, string]): string[] {
  const arr = [correct, wrongs[0], wrongs[1]];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function QuestionScreen({
  stage,
  categoryId,
  questionNumber,
  records,
  soundEnabled,
  onEnsureQuestionRecord,
  onRecordOutcome,
  onChangeQuestionNumber,
  onBackToCategories,
  onToggleSound,
  onGoHome,
}: QuestionScreenProps) {
  const [timeLeft, setTimeLeft] = useState<number>(TOTAL_SECONDS);
  const [isRunning, setIsRunning] = useState<boolean>(false);

  const timeLeftRef = useRef<number>(TOTAL_SECONDS);
  const autoAdvanceTimerRef = useRef<number | null>(null);

  const currentCategory = useMemo(
    () => ALL_CATEGORIES.find((c) => c.id === categoryId) ?? ALL_CATEGORIES[0],
    [categoryId]
  );
  const activeTheme = CATEGORY_THEMES[currentCategory.id];

  const currentPair = useMemo(
    () =>
      currentCategory.questions.find((q) => q.id === questionNumber) ??
      currentCategory.questions[0],
    [currentCategory, questionNumber]
  );

  const currentVariant = stage === 'elementary' ? currentPair.elementary : currentPair.middle;
  const currentKey = `${categoryId}:${currentPair.id}`;
  const currentKeyRef = useRef<string>(currentKey);
  currentKeyRef.current = currentKey;

  const existingRecord = records[currentKey];

  const fallbackOptions = useMemo(
    () => shuffleOptions(currentVariant.correctAnswer, currentVariant.wrongAnswers),
    [currentKey, currentVariant]
  );

  const currentRecord: QuestionRecord = existingRecord ?? {
    shuffledOptions: fallbackOptions,
    selectedOption: null,
    outcome: 'unanswered',
  };

  useEffect(() => {
    if (!existingRecord) {
      onEnsureQuestionRecord(
        currentKey,
        currentVariant.correctAnswer,
        currentVariant.wrongAnswers
      );
    }
  }, [currentKey, existingRecord, currentVariant, onEnsureQuestionRecord]);

  const clearAutoAdvance = useCallback(() => {
    if (autoAdvanceTimerRef.current !== null) {
      window.clearTimeout(autoAdvanceTimerRef.current);
      autoAdvanceTimerRef.current = null;
    }
  }, []);

  const stopActivity = useCallback(() => {
    clearAutoAdvance();
    setIsRunning(false);
    soundEngine.stopAll();
  }, [clearAutoAdvance]);

  useEffect(() => {
    clearAutoAdvance();
    setIsRunning(false);
    setTimeLeft(TOTAL_SECONDS);
    timeLeftRef.current = TOTAL_SECONDS;
  }, [currentKey, clearAutoAdvance]);

  useEffect(() => {
    return () => {
      clearAutoAdvance();
      soundEngine.stopAll();
    };
  }, [clearAutoAdvance]);

  useEffect(() => {
    if (!isRunning) return;

    const intervalId = window.setInterval(() => {
      const next = timeLeftRef.current - 1;
      timeLeftRef.current = next;
      setTimeLeft(next);

      if (next > 0) {
        soundEngine.playCountdownSecond(next);
      } else {
        window.clearInterval(intervalId);
        setIsRunning(false);
        soundEngine.playTimeout();

        const keyAtTimeout = currentKeyRef.current;
        const opts = records[keyAtTimeout]?.shuffledOptions ?? currentRecord.shuffledOptions;
        onRecordOutcome(keyAtTimeout, opts, null, 'timed_out');

        if (questionNumber < 15) {
          autoAdvanceTimerRef.current = window.setTimeout(() => {
            autoAdvanceTimerRef.current = null;
            soundEngine.playTransition();
            onChangeQuestionNumber(questionNumber + 1);
          }, 3000);
        }
      }
    }, 1000);

    return () => {
      window.clearInterval(intervalId);
    };
  }, [
    isRunning,
    questionNumber,
    records,
    currentRecord.shuffledOptions,
    onRecordOutcome,
    onChangeQuestionNumber,
  ]);

  const handleStartQuestion = () => {
    if (currentRecord.outcome !== 'unanswered' || isRunning) return;
    clearAutoAdvance();
    soundEngine.unlock();
    timeLeftRef.current = TOTAL_SECONDS;
    setTimeLeft(TOTAL_SECONDS);
    setIsRunning(true);
    soundEngine.startCountdownBed();
    soundEngine.playCountdownSecond(TOTAL_SECONDS);
  };

  const handleSelectOption = (option: string) => {
    if (!isRunning || currentRecord.outcome !== 'unanswered') return;
    clearAutoAdvance();
    setIsRunning(false);

    const isCorrect = option === currentVariant.correctAnswer;
    if (isCorrect) {
      soundEngine.playCorrect();
    } else {
      soundEngine.playWrong();
    }

    onRecordOutcome(
      currentKey,
      currentRecord.shuffledOptions,
      option,
      isCorrect ? 'correct' : 'wrong'
    );
  };

  const handlePrev = () => {
    if (questionNumber <= 1) return;
    stopActivity();
    soundEngine.unlock();
    soundEngine.playTransition();
    onChangeQuestionNumber(questionNumber - 1);
  };

  const handleNext = () => {
    if (questionNumber >= 15) return;
    stopActivity();
    soundEngine.unlock();
    soundEngine.playTransition();
    onChangeQuestionNumber(questionNumber + 1);
  };

  const handleBackToCategories = () => {
    stopActivity();
    soundEngine.unlock();
    soundEngine.playTransition();
    onBackToCategories();
  };

  const handleHome = () => {
    stopActivity();
    onGoHome();
  };

  const displaySeconds =
    currentRecord.outcome === 'timed_out'
      ? 0
      : currentRecord.outcome === 'unanswered' && !isRunning
        ? TOTAL_SECONDS
        : timeLeft;
  const radius = 38;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference * (1 - displaySeconds / TOTAL_SECONDS);

  const isUrgent = isRunning && displaySeconds <= 5;
  const isWarning = isRunning && displaySeconds > 5 && displaySeconds <= 10;

  const timerStrokeColor = isUrgent
    ? '#E11D48'
    : isWarning
      ? '#F59E0B'
      : currentRecord.outcome === 'timed_out'
        ? '#E11D48'
        : '#3B82F6';

  const isAnsweredOrTimedOut = currentRecord.outcome !== 'unanswered';
  const optionsInteractive = isRunning && !isAnsweredOrTimedOut;

  return (
    <div className="min-h-screen flex flex-col justify-between bg-gradient-to-br from-violet-100 via-sky-100 to-pink-100 text-slate-900 px-3 sm:px-6 py-4 sm:py-6">
      {/* Top Minimal Bar: Category + Question Number + Big 30s Timer */}
      <header className="w-full max-w-3xl lg:max-w-4xl mx-auto mb-4 sm:mb-6">
        <div className="flex items-center justify-between gap-4 px-2">
          <div className="flex flex-col gap-0.5 bg-white/85 backdrop-blur-sm border border-white rounded-2xl px-4 py-2.5 shadow-xs">
            <span className={`text-sm sm:text-base font-extrabold ${activeTheme.badgeText}`}>
              {currentCategory.title}
            </span>
            <span className="font-display text-lg sm:text-xl font-extrabold text-indigo-950 tabular-nums">
              السؤال {questionNumber} من ١٥
            </span>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            {currentRecord.outcome === 'timed_out' && (
              <span className="bg-white/90 px-3.5 py-1.5 rounded-xl border border-rose-200 text-base sm:text-xl font-display font-extrabold text-rose-600 shadow-xs">
                انتهى الوقت!
              </span>
            )}
            <div
              className={`relative w-21 h-21 sm:w-24 sm:h-24 flex items-center justify-center transition-transform duration-150 ${
                isUrgent ? 'scale-105' : ''
              }`}
              aria-live="polite"
              aria-label={`الوقت المتبقي ${displaySeconds} ثانية`}
            >
              <svg
                className="w-full h-full -rotate-90 drop-shadow-sm"
                viewBox="0 0 92 92"
                aria-hidden="true"
              >
                <circle
                  cx="46"
                  cy="46"
                  r={radius}
                  fill="#FFFFFF"
                  stroke="#E0E7FF"
                  strokeWidth="7"
                />
                <circle
                  cx="46"
                  cy="46"
                  r={radius}
                  fill="none"
                  stroke={timerStrokeColor}
                  strokeWidth="7"
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  strokeDashoffset={strokeDashoffset}
                  className="transition-[stroke-dashoffset,stroke] duration-300 ease-linear"
                />
              </svg>
              <span
                className={`absolute font-display text-3xl sm:text-4xl font-extrabold tabular-nums ${
                  isUrgent || currentRecord.outcome === 'timed_out'
                    ? 'text-rose-600'
                    : isWarning
                      ? 'text-amber-600'
                      : 'text-blue-700'
                }`}
              >
                {displaySeconds}
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* Center Clean White Question Card */}
      <main className="flex-1 w-full max-w-3xl lg:max-w-4xl mx-auto flex flex-col justify-center">
        <section
          className={`bg-white border-2 ${activeTheme.cardBorder} rounded-3xl shadow-xl shadow-indigo-500/10 p-6 sm:p-10 lg:p-12`}
        >
          <h1 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 leading-relaxed text-center mb-8 sm:mb-10">
            {currentVariant.question}
          </h1>

          {/* Ready State Start Button: Eye-catching Orange + Yellow Gradient */}
          {!isRunning && currentRecord.outcome === 'unanswered' && (
            <div className="mb-6 sm:mb-7">
              <button
                type="button"
                onClick={handleStartQuestion}
                className="w-full min-h-[68px] sm:min-h-[76px] rounded-2xl bg-gradient-to-l from-orange-500 via-amber-400 to-yellow-400 hover:brightness-105 active:scale-[0.99] text-slate-950 font-display text-2xl sm:text-3xl font-extrabold border-2 border-orange-400 shadow-xl shadow-orange-400/35 transition-all duration-150 flex items-center justify-center gap-3 cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-300"
              >
                <span>ابدأ</span>
                <span aria-hidden="true">▶</span>
              </button>
            </div>
          )}

          {/* 3 Large Option Buttons ONLY */}
          <div className="grid grid-cols-1 gap-3.5 sm:gap-4">
            {currentRecord.shuffledOptions.map((option, idx) => {
              const isCorrectOption = option === currentVariant.correctAnswer;
              const isSelectedOption = currentRecord.selectedOption === option;

              let optionClasses =
                'bg-indigo-50/50 border-indigo-200 text-indigo-900/60 cursor-not-allowed';

              if (optionsInteractive) {
                optionClasses =
                  'bg-white border-sky-200 text-slate-900 hover:bg-sky-50 hover:border-sky-500 active:scale-[0.995] cursor-pointer shadow-sm';
              } else if (isAnsweredOrTimedOut) {
                if (isCorrectOption) {
                  optionClasses =
                    'bg-gradient-to-l from-emerald-500 to-green-600 border-emerald-700 text-white shadow-lg shadow-emerald-500/25 cursor-default';
                } else if (isSelectedOption && currentRecord.outcome === 'wrong') {
                  optionClasses =
                    'bg-gradient-to-l from-rose-500 to-red-600 border-red-700 text-white shadow-lg shadow-rose-500/25 cursor-default';
                } else {
                  optionClasses =
                    'bg-sky-50/40 border-sky-100 text-slate-400 cursor-default';
                }
              }

              return (
                <button
                  key={`${currentKey}-${idx}`}
                  type="button"
                  disabled={!optionsInteractive}
                  onClick={() => handleSelectOption(option)}
                  className={`w-full min-h-[68px] sm:min-h-[78px] rounded-2xl border-2 px-5 sm:px-7 py-4 text-xl sm:text-2xl font-bold transition-all duration-150 flex items-center justify-between gap-4 text-right focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-300 ${optionClasses}`}
                >
                  <span className="flex items-center gap-4">
                    <span
                      className={`w-10 h-10 sm:w-11 sm:h-11 rounded-xl flex items-center justify-center font-display font-extrabold text-lg sm:text-xl shrink-0 ${
                        isAnsweredOrTimedOut && isCorrectOption
                          ? 'bg-emerald-700 text-white'
                          : isAnsweredOrTimedOut &&
                              isSelectedOption &&
                              currentRecord.outcome === 'wrong'
                            ? 'bg-red-700 text-white'
                            : LETTER_BADGE_COLORS[idx]
                      }`}
                    >
                      {OPTION_LETTERS[idx]}
                    </span>
                    <span className="leading-snug">{option}</span>
                  </span>

                  {isAnsweredOrTimedOut && isCorrectOption && (
                    <span
                      className="w-9 h-9 rounded-full bg-white/25 flex items-center justify-center shrink-0"
                      aria-label="إجابة صحيحة"
                    >
                      <Check className="w-6 h-6 stroke-[3]" />
                    </span>
                  )}
                  {isAnsweredOrTimedOut &&
                    isSelectedOption &&
                    currentRecord.outcome === 'wrong' && (
                      <span
                        className="w-9 h-9 rounded-full bg-white/25 flex items-center justify-center shrink-0"
                        aria-label="إجابة خاطئة"
                      >
                        <X className="w-6 h-6 stroke-[3]" />
                      </span>
                    )}
                </button>
              );
            })}
          </div>
        </section>

        {/* Bottom Small Navigation & Utility Controls ONLY */}
        <div className="mt-5 sm:mt-6 flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleBackToCategories}
              className="min-h-[44px] px-3.5 py-2 rounded-xl border-2 border-violet-300 bg-white hover:bg-violet-50 text-violet-900 text-sm sm:text-base font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
            >
              ⬅ الأقسام
            </button>

            <button
              type="button"
              disabled={questionNumber <= 1}
              onClick={handlePrev}
              className={`min-h-[44px] px-3.5 py-2 rounded-xl border-2 text-sm sm:text-base font-bold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
                questionNumber <= 1
                  ? 'bg-white/60 border-sky-100 text-sky-300 cursor-not-allowed'
                  : 'bg-white border-sky-300 text-sky-900 hover:bg-sky-50 cursor-pointer shadow-xs'
              }`}
            >
              السابق
            </button>

            <button
              type="button"
              disabled={questionNumber >= 15}
              onClick={handleNext}
              className={`min-h-[44px] px-3.5 py-2 rounded-xl border-2 text-sm sm:text-base font-bold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 ${
                questionNumber >= 15
                  ? 'bg-white/60 border-blue-100 text-blue-300 cursor-not-allowed'
                  : 'bg-gradient-to-l from-sky-500 to-blue-600 border-blue-700 text-white hover:brightness-105 cursor-pointer shadow-sm'
              }`}
            >
              التالي
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onToggleSound}
              aria-label={soundEnabled ? 'إيقاف الصوت' : 'تشغيل الصوت'}
              className={`min-h-[44px] px-3.5 py-2 rounded-xl border-2 text-sm sm:text-base font-bold flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
                soundEnabled
                  ? 'bg-white text-sky-800 border-sky-300 hover:bg-sky-50'
                  : 'bg-rose-50 text-rose-700 border-rose-200 hover:bg-rose-100'
              }`}
            >
              {soundEnabled ? (
                <Volume2 className="w-4 h-4 shrink-0" aria-hidden="true" />
              ) : (
                <VolumeX className="w-4 h-4 shrink-0" aria-hidden="true" />
              )}
              <span>{soundEnabled ? 'الصوت' : 'صامت'}</span>
            </button>

            <button
              type="button"
              onClick={handleHome}
              className="min-h-[44px] px-3.5 py-2 rounded-xl border-2 border-pink-300 bg-white hover:bg-pink-50 text-pink-900 text-sm sm:text-base font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-400"
            >
              🏠 الرئيسية
            </button>
          </div>
        </div>
      </main>

      <div className="mt-4">
        <CreatorFooter compact />
      </div>
    </div>
  );
}
