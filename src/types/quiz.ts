export type Stage = 'elementary' | 'middle';

export type CategoryId =
  | 'seerah'
  | 'quran'
  | 'hadith'
  | 'fiqh'
  | 'islamic_history'
  | 'geography'
  | 'general_knowledge'
  | 'math'
  | 'science'
  | 'astronomy'
  | 'sports'
  | 'arabic_language'
  | 'english'
  | 'digital_skills';

export interface QuestionVariant {
  question: string;
  correctAnswer: string;
  wrongAnswers: [string, string];
}

export interface QuestionPair {
  id: number; // 1..15
  elementary: QuestionVariant;
  middle: QuestionVariant;
}

export interface CategoryData {
  id: CategoryId;
  title: string;
  questions: QuestionPair[];
}

export type QuestionOutcome = 'unanswered' | 'correct' | 'wrong' | 'timed_out';

export interface QuestionRecord {
  shuffledOptions: string[];
  selectedOption: string | null;
  outcome: QuestionOutcome;
}
