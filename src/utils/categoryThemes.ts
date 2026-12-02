import { CategoryId } from '../types/quiz';

export interface CategoryTheme {
  buttonIdle: string;
  buttonActive: string;
  badgeText: string;
  cardBorder: string;
  numberIdle: string;
  numberSelected: string;
}

export const CATEGORY_THEMES: Record<CategoryId, CategoryTheme> = {
  seerah: {
    buttonIdle:
      'bg-emerald-50 border-emerald-300 text-emerald-900 hover:bg-emerald-100',
    buttonActive:
      'bg-gradient-to-l from-emerald-500 to-green-500 border-emerald-600 text-white shadow-lg shadow-emerald-500/30 ring-2 ring-emerald-300',
    badgeText: 'text-emerald-700',
    cardBorder: 'border-emerald-300',
    numberIdle:
      'bg-emerald-50 border-emerald-200 text-emerald-900 hover:bg-emerald-500 hover:text-white hover:border-emerald-600',
    numberSelected:
      'bg-gradient-to-br from-emerald-500 to-green-600 border-emerald-700 text-white shadow-lg shadow-emerald-500/35 ring-2 ring-emerald-300',
  },
  quran: {
    buttonIdle: 'bg-sky-50 border-sky-300 text-sky-900 hover:bg-sky-100',
    buttonActive:
      'bg-gradient-to-l from-sky-500 to-blue-500 border-sky-600 text-white shadow-lg shadow-sky-500/30 ring-2 ring-sky-300',
    badgeText: 'text-sky-700',
    cardBorder: 'border-sky-300',
    numberIdle:
      'bg-sky-50 border-sky-200 text-sky-900 hover:bg-sky-500 hover:text-white hover:border-sky-600',
    numberSelected:
      'bg-gradient-to-br from-sky-500 to-blue-600 border-sky-700 text-white shadow-lg shadow-sky-500/35 ring-2 ring-sky-300',
  },
  hadith: {
    buttonIdle: 'bg-amber-50 border-amber-300 text-amber-950 hover:bg-amber-100',
    buttonActive:
      'bg-gradient-to-l from-amber-500 to-yellow-500 border-amber-600 text-slate-950 shadow-lg shadow-amber-500/30 ring-2 ring-amber-300',
    badgeText: 'text-amber-700',
    cardBorder: 'border-amber-300',
    numberIdle:
      'bg-amber-50 border-amber-200 text-amber-950 hover:bg-amber-500 hover:text-white hover:border-amber-600',
    numberSelected:
      'bg-gradient-to-br from-amber-500 to-orange-500 border-amber-700 text-white shadow-lg shadow-amber-500/35 ring-2 ring-amber-300',
  },
  fiqh: {
    buttonIdle: 'bg-violet-50 border-violet-300 text-violet-900 hover:bg-violet-100',
    buttonActive:
      'bg-gradient-to-l from-violet-500 to-purple-600 border-violet-600 text-white shadow-lg shadow-violet-500/30 ring-2 ring-violet-300',
    badgeText: 'text-violet-700',
    cardBorder: 'border-violet-300',
    numberIdle:
      'bg-violet-50 border-violet-200 text-violet-900 hover:bg-violet-500 hover:text-white hover:border-violet-600',
    numberSelected:
      'bg-gradient-to-br from-violet-500 to-purple-600 border-violet-700 text-white shadow-lg shadow-violet-500/35 ring-2 ring-violet-300',
  },
  islamic_history: {
    buttonIdle: 'bg-orange-50 border-orange-300 text-orange-950 hover:bg-orange-100',
    buttonActive:
      'bg-gradient-to-l from-orange-500 to-amber-500 border-orange-600 text-white shadow-lg shadow-orange-500/30 ring-2 ring-orange-300',
    badgeText: 'text-orange-700',
    cardBorder: 'border-orange-300',
    numberIdle:
      'bg-orange-50 border-orange-200 text-orange-950 hover:bg-orange-500 hover:text-white hover:border-orange-600',
    numberSelected:
      'bg-gradient-to-br from-orange-500 to-amber-600 border-orange-700 text-white shadow-lg shadow-orange-500/35 ring-2 ring-orange-300',
  },
  geography: {
    buttonIdle: 'bg-teal-50 border-teal-300 text-teal-900 hover:bg-teal-100',
    buttonActive:
      'bg-gradient-to-l from-teal-500 to-cyan-500 border-teal-600 text-white shadow-lg shadow-teal-500/30 ring-2 ring-teal-300',
    badgeText: 'text-teal-700',
    cardBorder: 'border-teal-300',
    numberIdle:
      'bg-teal-50 border-teal-200 text-teal-900 hover:bg-teal-500 hover:text-white hover:border-teal-600',
    numberSelected:
      'bg-gradient-to-br from-teal-500 to-cyan-600 border-teal-700 text-white shadow-lg shadow-teal-500/35 ring-2 ring-teal-300',
  },
  general_knowledge: {
    buttonIdle: 'bg-pink-50 border-pink-300 text-pink-900 hover:bg-pink-100',
    buttonActive:
      'bg-gradient-to-l from-pink-500 to-rose-500 border-pink-600 text-white shadow-lg shadow-pink-500/30 ring-2 ring-pink-300',
    badgeText: 'text-pink-700',
    cardBorder: 'border-pink-300',
    numberIdle:
      'bg-pink-50 border-pink-200 text-pink-900 hover:bg-pink-500 hover:text-white hover:border-pink-600',
    numberSelected:
      'bg-gradient-to-br from-pink-500 to-rose-500 border-pink-700 text-white shadow-lg shadow-pink-500/35 ring-2 ring-pink-300',
  },
  math: {
    buttonIdle: 'bg-blue-50 border-blue-300 text-blue-900 hover:bg-blue-100',
    buttonActive:
      'bg-gradient-to-l from-blue-500 to-indigo-600 border-blue-600 text-white shadow-lg shadow-blue-500/30 ring-2 ring-blue-300',
    badgeText: 'text-blue-700',
    cardBorder: 'border-blue-300',
    numberIdle:
      'bg-blue-50 border-blue-200 text-blue-900 hover:bg-blue-600 hover:text-white hover:border-blue-700',
    numberSelected:
      'bg-gradient-to-br from-blue-500 to-indigo-600 border-blue-700 text-white shadow-lg shadow-blue-500/35 ring-2 ring-blue-300',
  },
  science: {
    buttonIdle: 'bg-lime-50 border-lime-400 text-lime-950 hover:bg-lime-100',
    buttonActive:
      'bg-gradient-to-l from-green-500 to-lime-500 border-green-600 text-white shadow-lg shadow-green-500/30 ring-2 ring-lime-300',
    badgeText: 'text-green-700',
    cardBorder: 'border-lime-400',
    numberIdle:
      'bg-lime-50 border-lime-300 text-lime-950 hover:bg-green-500 hover:text-white hover:border-green-600',
    numberSelected:
      'bg-gradient-to-br from-green-500 to-emerald-600 border-green-700 text-white shadow-lg shadow-green-500/35 ring-2 ring-lime-300',
  },
  astronomy: {
    buttonIdle: 'bg-indigo-50 border-indigo-300 text-indigo-900 hover:bg-indigo-100',
    buttonActive:
      'bg-gradient-to-l from-indigo-500 to-purple-600 border-indigo-600 text-white shadow-lg shadow-indigo-500/30 ring-2 ring-indigo-300',
    badgeText: 'text-indigo-700',
    cardBorder: 'border-indigo-300',
    numberIdle:
      'bg-indigo-50 border-indigo-200 text-indigo-900 hover:bg-indigo-600 hover:text-white hover:border-indigo-700',
    numberSelected:
      'bg-gradient-to-br from-indigo-500 to-violet-600 border-indigo-700 text-white shadow-lg shadow-indigo-500/35 ring-2 ring-indigo-300',
  },
  sports: {
    buttonIdle: 'bg-rose-50 border-rose-300 text-rose-900 hover:bg-rose-100',
    buttonActive:
      'bg-gradient-to-l from-rose-500 to-red-500 border-rose-600 text-white shadow-lg shadow-rose-500/30 ring-2 ring-rose-300',
    badgeText: 'text-rose-700',
    cardBorder: 'border-rose-300',
    numberIdle:
      'bg-rose-50 border-rose-200 text-rose-900 hover:bg-rose-500 hover:text-white hover:border-rose-600',
    numberSelected:
      'bg-gradient-to-br from-rose-500 to-pink-600 border-rose-700 text-white shadow-lg shadow-rose-500/35 ring-2 ring-rose-300',
  },
  arabic_language: {
    buttonIdle: 'bg-fuchsia-50 border-fuchsia-300 text-fuchsia-900 hover:bg-fuchsia-100',
    buttonActive:
      'bg-gradient-to-l from-fuchsia-500 to-purple-600 border-fuchsia-600 text-white shadow-lg shadow-fuchsia-500/30 ring-2 ring-fuchsia-300',
    badgeText: 'text-fuchsia-700',
    cardBorder: 'border-fuchsia-300',
    numberIdle:
      'bg-fuchsia-50 border-fuchsia-200 text-fuchsia-900 hover:bg-fuchsia-500 hover:text-white hover:border-fuchsia-600',
    numberSelected:
      'bg-gradient-to-br from-fuchsia-500 to-purple-600 border-fuchsia-700 text-white shadow-lg shadow-fuchsia-500/35 ring-2 ring-fuchsia-300',
  },
  english: {
    buttonIdle: 'bg-cyan-50 border-cyan-300 text-cyan-900 hover:bg-cyan-100',
    buttonActive:
      'bg-gradient-to-l from-cyan-500 to-teal-600 border-cyan-600 text-white shadow-lg shadow-cyan-500/30 ring-2 ring-cyan-300',
    badgeText: 'text-cyan-700',
    cardBorder: 'border-cyan-300',
    numberIdle:
      'bg-cyan-50 border-cyan-200 text-cyan-900 hover:bg-cyan-500 hover:text-white hover:border-cyan-600',
    numberSelected:
      'bg-gradient-to-br from-cyan-500 to-teal-600 border-cyan-700 text-white shadow-lg shadow-cyan-500/35 ring-2 ring-cyan-300',
  },
  digital_skills: {
    buttonIdle: 'bg-purple-50 border-purple-300 text-purple-900 hover:bg-purple-100',
    buttonActive:
      'bg-gradient-to-l from-purple-500 to-indigo-600 border-purple-600 text-white shadow-lg shadow-purple-500/30 ring-2 ring-purple-300',
    badgeText: 'text-purple-700',
    cardBorder: 'border-purple-300',
    numberIdle:
      'bg-purple-50 border-purple-200 text-purple-900 hover:bg-purple-500 hover:text-white hover:border-purple-600',
    numberSelected:
      'bg-gradient-to-br from-purple-500 to-indigo-600 border-purple-700 text-white shadow-lg shadow-purple-500/35 ring-2 ring-purple-300',
  },
};
