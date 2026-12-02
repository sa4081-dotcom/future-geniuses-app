import { RotateCcw, Volume2, VolumeX } from 'lucide-react';
import { ALL_CATEGORIES } from '../data/categories';
import { CategoryId, QuestionRecord, Stage } from '../types/quiz';
import { CATEGORY_THEMES } from '../utils/categoryThemes';
import { CreatorFooter } from './CreatorFooter';

interface CategoriesScreenProps {
  stage: Stage;
  selectedCategoryId: CategoryId;
  currentQuestionNumber: number;
  records: Record<string, QuestionRecord>;
  soundEnabled: boolean;
  onSelectCategory: (categoryId: CategoryId) => void;
  onSelectQuestion: (questionNumber: number) => void;
  onReset: () => void;
  onToggleSound: () => void;
  onGoHome: () => void;
}

export function CategoriesScreen({
  stage,
  selectedCategoryId,
  currentQuestionNumber,
  records,
  soundEnabled,
  onSelectCategory,
  onSelectQuestion,
  onReset,
  onToggleSound,
  onGoHome,
}: CategoriesScreenProps) {
  const currentCategory =
    ALL_CATEGORIES.find((c) => c.id === selectedCategoryId) ?? ALL_CATEGORIES[0];
  const activeTheme = CATEGORY_THEMES[currentCategory.id];

  let correctCount = 0;
  let wrongCount = 0;
  for (const rec of Object.values(records)) {
    if (rec.outcome === 'correct') correctCount += 1;
    else if (rec.outcome === 'wrong') wrongCount += 1;
  }

  return (
    <div className="min-h-screen flex flex-col justify-between bg-gradient-to-br from-violet-100 via-sky-100 to-pink-100 text-slate-900">
      {/* Top Bar */}
      <header className="w-full bg-white/90 backdrop-blur-md border-b border-violet-200/70 px-4 sm:px-6 py-3 shadow-xs">
        <div className="max-w-4xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="font-display text-xl sm:text-2xl font-extrabold bg-gradient-to-l from-amber-500 via-orange-500 to-yellow-500 bg-clip-text text-transparent whitespace-nowrap shrink-0">
              عباقرة المستقبل
            </span>
            <span aria-hidden="true" className="text-violet-300">
              ·
            </span>
            <span
              className={`text-sm sm:text-base font-extrabold whitespace-nowrap shrink-0 ${
                stage === 'elementary' ? 'text-emerald-600' : 'text-blue-600'
              }`}
            >
              {stage === 'elementary' ? 'ابتدائية' : 'متوسطة'}
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onToggleSound}
              aria-label={soundEnabled ? 'إيقاف الصوت' : 'تشغيل الصوت'}
              className={`min-h-[42px] px-3 py-2 rounded-xl border-2 text-sm font-bold flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
                soundEnabled
                  ? 'bg-sky-50 text-sky-800 border-sky-300 hover:bg-sky-100'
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
              onClick={onReset}
              className="min-h-[42px] px-3 py-2 rounded-xl border-2 border-amber-300 bg-amber-50 hover:bg-amber-100 text-amber-900 text-sm font-bold flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
            >
              <RotateCcw className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>إعادة</span>
            </button>

            <button
              type="button"
              onClick={onGoHome}
              className="min-h-[42px] px-3.5 py-2 rounded-xl border-2 border-violet-300 bg-violet-50 hover:bg-violet-100 text-violet-900 text-sm font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
            >
              🏠 الرئيسية
            </button>
          </div>
        </div>
      </header>

      {/* Main Hub: Score Counter + 11 Colorful Category Buttons + 1-15 Number Grid */}
      <main className="flex-1 w-full px-3 sm:px-6 py-5 sm:py-8 flex items-center">
        <div className="w-full max-w-4xl mx-auto">
          <section className="bg-white border-2 border-white/90 rounded-3xl shadow-xl shadow-indigo-500/10 p-5 sm:p-8">
            {/* Compact Score Counter */}
            <div className="flex flex-wrap items-center justify-between gap-3 mb-6 pb-4 border-b border-violet-100">
              <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-indigo-950">
                اختر القسم والسؤال
              </h1>

              <div
                className="flex items-center gap-3 text-base sm:text-lg font-extrabold tabular-nums whitespace-nowrap shrink-0"
                aria-label="النتيجة"
              >
                <span className="text-emerald-600">صح ✅ {correctCount}</span>
                <span className="text-violet-300" aria-hidden="true">
                  /
                </span>
                <span className="text-rose-600">خطأ ❌ {wrongCount}</span>
              </div>
            </div>

            {/* 11 Distinctly Colored Category Buttons */}
            <div className="mb-7">
              <p className="text-base sm:text-lg font-bold text-indigo-900 mb-3">
                الأقسام (١٤ قسماً)
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2.5 sm:gap-3">
                {ALL_CATEGORIES.map((cat) => {
                  const theme = CATEGORY_THEMES[cat.id];
                  const isSelected = cat.id === selectedCategoryId;

                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => onSelectCategory(cat.id)}
                      aria-pressed={isSelected}
                      className={`min-h-[54px] sm:min-h-[58px] rounded-2xl border-2 px-3 py-2.5 text-base sm:text-lg font-display font-bold transition-all duration-150 cursor-pointer flex items-center justify-center text-center whitespace-nowrap truncate focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-300 ${
                        isSelected ? `${theme.buttonActive} scale-[1.02]` : theme.buttonIdle
                      }`}
                    >
                      {cat.title}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 1-15 Question Grid */}
            <div>
              <p className={`text-base sm:text-lg font-extrabold mb-3 ${activeTheme.badgeText}`}>
                أسئلة قسم {currentCategory.title}
              </p>
              <div className="grid grid-cols-3 sm:grid-cols-5 gap-3 sm:gap-3.5">
                {Array.from({ length: 15 }, (_, idx) => idx + 1).map((num) => {
                  const key = `${selectedCategoryId}:${num}`;
                  const outcome = records[key]?.outcome ?? 'unanswered';
                  const isSelectedNum = num === currentQuestionNumber;

                  let tileClasses = isSelectedNum
                    ? `${activeTheme.numberSelected} scale-[1.03]`
                    : `${activeTheme.numberIdle} shadow-xs`;

                  if (outcome === 'correct') {
                    tileClasses = isSelectedNum
                      ? 'bg-gradient-to-br from-emerald-500 to-green-600 text-white border-emerald-700 shadow-lg shadow-emerald-500/35 ring-2 ring-emerald-300 scale-[1.03]'
                      : 'bg-emerald-100 text-emerald-800 border-emerald-400 hover:bg-emerald-500 hover:text-white';
                  } else if (outcome === 'wrong') {
                    tileClasses = isSelectedNum
                      ? 'bg-gradient-to-br from-rose-500 to-red-600 text-white border-red-700 shadow-lg shadow-rose-500/35 ring-2 ring-rose-300 scale-[1.03]'
                      : 'bg-rose-100 text-rose-800 border-rose-400 hover:bg-rose-500 hover:text-white';
                  } else if (outcome === 'timed_out') {
                    tileClasses = isSelectedNum
                      ? 'bg-gradient-to-br from-amber-500 to-orange-500 text-white border-orange-600 shadow-lg shadow-amber-500/35 ring-2 ring-amber-300 scale-[1.03]'
                      : 'bg-amber-100 text-amber-900 border-amber-400 hover:bg-amber-500 hover:text-white';
                  }

                  return (
                    <button
                      key={num}
                      type="button"
                      onClick={() => onSelectQuestion(num)}
                      aria-label={`السؤال ${num}`}
                      className={`min-h-[60px] sm:min-h-[68px] rounded-2xl border-2 text-2xl sm:text-3xl font-display font-extrabold tabular-nums transition-all duration-150 active:scale-[0.97] cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-300 ${tileClasses}`}
                    >
                      {num}
                    </button>
                  );
                })}
              </div>
            </div>
          </section>
        </div>
      </main>

      <CreatorFooter compact />
    </div>
  );
}
