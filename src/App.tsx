import { useCallback, useState } from 'react';
import { CategoriesScreen } from './components/CategoriesScreen';
import { QuestionScreen } from './components/QuestionScreen';
import { SplashScreen } from './components/SplashScreen';
import { ALL_CATEGORIES } from './data/categories';
import { CategoryId, QuestionRecord, Stage } from './types/quiz';
import { soundEngine } from './utils/soundEngine';

type Screen = 'splash' | 'categories' | 'question';

function shuffleOptions(correct: string, wrongs: [string, string]): string[] {
  const arr = [correct, wrongs[0], wrongs[1]];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export default function App() {
  const [screen, setScreen] = useState<Screen>('splash');
  const [selectedStage, setSelectedStage] = useState<Stage | null>(null);
  const [selectedCategoryId, setSelectedCategoryId] = useState<CategoryId>(ALL_CATEGORIES[0].id);
  const [currentQuestionNumber, setCurrentQuestionNumber] = useState<number>(1);
  const [records, setRecords] = useState<Record<string, QuestionRecord>>({});
  const [soundEnabled, setSoundEnabled] = useState<boolean>(soundEngine.isEnabled());

  const handleSelectStage = (nextStage: Stage) => {
    if (nextStage !== selectedStage) {
      setRecords({});
    }
    setSelectedStage(nextStage);
  };

  const handleStartFromSplash = () => {
    if (!selectedStage) return;
    soundEngine.unlock();
    soundEngine.playTransition();
    setScreen('categories');
  };

  const handleSelectCategory = (categoryId: CategoryId) => {
    setSelectedCategoryId(categoryId);
  };

  const handleSelectQuestion = (questionNumber: number) => {
    soundEngine.unlock();
    soundEngine.playTransition();
    setCurrentQuestionNumber(questionNumber);
    setScreen('question');
  };

  const handleEnsureQuestionRecord = useCallback(
    (key: string, correctAnswer: string, wrongs: [string, string]) => {
      setRecords((prev) => {
        if (prev[key]) return prev;
        return {
          ...prev,
          [key]: {
            shuffledOptions: shuffleOptions(correctAnswer, wrongs),
            selectedOption: null,
            outcome: 'unanswered',
          },
        };
      });
    },
    []
  );

  const handleRecordOutcome = useCallback(
    (
      key: string,
      shuffledOptions: string[],
      selectedOption: string | null,
      outcome: 'correct' | 'wrong' | 'timed_out'
    ) => {
      setRecords((prev) => ({
        ...prev,
        [key]: {
          shuffledOptions,
          selectedOption,
          outcome,
        },
      }));
    },
    []
  );

  const handleReset = () => {
    soundEngine.stopAll();
    setRecords({});
  };

  const handleToggleSound = () => {
    const next = !soundEnabled;
    soundEngine.unlock();
    soundEngine.setEnabled(next);
    setSoundEnabled(next);
  };

  const handleGoHome = () => {
    soundEngine.stopAll();
    setScreen('splash');
  };

  const handleBackToCategories = () => {
    setScreen('categories');
  };

  if (screen === 'splash' || !selectedStage) {
    return (
      <SplashScreen
        selectedStage={selectedStage}
        onSelectStage={handleSelectStage}
        onStart={handleStartFromSplash}
      />
    );
  }

  if (screen === 'categories') {
    return (
      <CategoriesScreen
        stage={selectedStage}
        selectedCategoryId={selectedCategoryId}
        currentQuestionNumber={currentQuestionNumber}
        records={records}
        soundEnabled={soundEnabled}
        onSelectCategory={handleSelectCategory}
        onSelectQuestion={handleSelectQuestion}
        onReset={handleReset}
        onToggleSound={handleToggleSound}
        onGoHome={handleGoHome}
      />
    );
  }

  return (
    <QuestionScreen
      stage={selectedStage}
      categoryId={selectedCategoryId}
      questionNumber={currentQuestionNumber}
      records={records}
      soundEnabled={soundEnabled}
      onEnsureQuestionRecord={handleEnsureQuestionRecord}
      onRecordOutcome={handleRecordOutcome}
      onChangeQuestionNumber={setCurrentQuestionNumber}
      onBackToCategories={handleBackToCategories}
      onToggleSound={handleToggleSound}
      onGoHome={handleGoHome}
    />
  );
}
