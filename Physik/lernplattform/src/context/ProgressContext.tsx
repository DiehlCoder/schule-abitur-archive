import React, { createContext, useContext, useEffect, useState } from 'react';
import type {
  ChapterStatus,
  ExamAttemptRecord,
  LearningProgress,
  MistakeRecord,
} from '../types/learning';

const STORAGE_KEY = 'physik_lk_wellen_progress_v1';
const THEME_KEY = 'physik_lk_wellen_theme_v1';

const defaultProgress: LearningProgress = {
  chapterStatus: {},
  completedExercises: {},
  flashcardBox: {},
  quizAnswers: {},
  mistakes: [],
  examAttempts: [],
  watchedVideos: {},
};

interface ProgressContextValue {
  progress: LearningProgress;
  theme: 'dark' | 'light';
  toggleTheme: () => void;
  setChapterStatus: (chapterId: string, status: ChapterStatus) => void;
  recordExerciseResult: (
    exerciseId: string,
    chapterId: string,
    score: number,
    maxPoints: number,
    errorTag?: string,
    sourceTitle?: string
  ) => void;
  setFlashcardState: (cardId: string, state: 'new' | 'review' | 'known') => void;
  recordQuizAnswer: (
    quizId: string,
    chapterId: string,
    correct: boolean,
    cognitiveType: 'knowledge' | 'understanding',
    errorTag: string,
    sourceTitle: string
  ) => void;
  recordExamAttempt: (attempt: ExamAttemptRecord) => void;
  toggleVideoWatched: (videoId: string) => void;
  clearMistakes: () => void;
  resetAllProgress: () => void;
}

const ProgressContext = createContext<ProgressContextValue | null>(null);

export const ProgressProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [progress, setProgress] = useState<LearningProgress>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        return { ...defaultProgress, ...JSON.parse(raw) };
      }
    } catch {
      // ignore storage errors
    }
    return defaultProgress;
  });

  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    try {
      const saved = localStorage.getItem(THEME_KEY);
      if (saved === 'light' || saved === 'dark') return saved;
    } catch {
      // ignore
    }
    return 'dark';
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // ignore
    }
  }, [progress]);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch {
      // ignore
    }
  }, [theme]);

  const toggleTheme = () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));

  const setChapterStatus = (chapterId: string, status: ChapterStatus) => {
    setProgress((prev) => ({
      ...prev,
      chapterStatus: { ...prev.chapterStatus, [chapterId]: status },
    }));
  };

  const recordExerciseResult = (
    exerciseId: string,
    chapterId: string,
    score: number,
    maxPoints: number,
    errorTag?: string,
    sourceTitle?: string
  ) => {
    setProgress((prev) => {
      const existing = prev.completedExercises[exerciseId];
      const nextCompleted = {
        ...prev.completedExercises,
        [exerciseId]: {
          score: Math.max(existing?.score ?? 0, score),
          maxPoints,
          attempts: (existing?.attempts ?? 0) + 1,
        },
      };

      const nextStatus = { ...prev.chapterStatus };
      if (!nextStatus[chapterId] || nextStatus[chapterId] === 'not_started') {
        nextStatus[chapterId] = 'in_progress';
      }

      let nextMistakes = prev.mistakes;
      if (score < maxPoints && errorTag) {
        const entry: MistakeRecord = {
          id: `${exerciseId}-${Date.now()}`,
          chapterId,
          errorTag,
          sourceTitle: sourceTitle ?? exerciseId,
          timestamp: Date.now(),
        };
        nextMistakes = [entry, ...prev.mistakes].slice(0, 60);
      }

      return {
        ...prev,
        chapterStatus: nextStatus,
        completedExercises: nextCompleted,
        mistakes: nextMistakes,
      };
    });
  };

  const setFlashcardState = (cardId: string, state: 'new' | 'review' | 'known') => {
    setProgress((prev) => ({
      ...prev,
      flashcardBox: { ...prev.flashcardBox, [cardId]: state },
    }));
  };

  const recordQuizAnswer = (
    quizId: string,
    chapterId: string,
    correct: boolean,
    cognitiveType: 'knowledge' | 'understanding',
    errorTag: string,
    sourceTitle: string
  ) => {
    setProgress((prev) => {
      const nextQuiz = {
        ...prev.quizAnswers,
        [quizId]: { correct, cognitiveType },
      };
      let nextMistakes = prev.mistakes;
      if (!correct) {
        const entry: MistakeRecord = {
          id: `${quizId}-${Date.now()}`,
          chapterId,
          errorTag,
          sourceTitle,
          timestamp: Date.now(),
        };
        nextMistakes = [entry, ...prev.mistakes].slice(0, 60);
      }
      return {
        ...prev,
        quizAnswers: nextQuiz,
        mistakes: nextMistakes,
      };
    });
  };

  const recordExamAttempt = (attempt: ExamAttemptRecord) => {
    setProgress((prev) => ({
      ...prev,
      examAttempts: [attempt, ...prev.examAttempts].slice(0, 20),
    }));
  };

  const toggleVideoWatched = (videoId: string) => {
    setProgress((prev) => {
      const current = prev.watchedVideos ?? {};
      return {
        ...prev,
        watchedVideos: { ...current, [videoId]: !current[videoId] },
      };
    });
  };

  const clearMistakes = () => {
    setProgress((prev) => ({ ...prev, mistakes: [] }));
  };

  const resetAllProgress = () => {
    setProgress(defaultProgress);
  };

  return (
    <ProgressContext.Provider
      value={{
        progress,
        theme,
        toggleTheme,
        setChapterStatus,
        recordExerciseResult,
        setFlashcardState,
        recordQuizAnswer,
        recordExamAttempt,
        toggleVideoWatched,
        clearMistakes,
        resetAllProgress,
      }}
    >
      {children}
    </ProgressContext.Provider>
  );
};

export function useProgress(): ProgressContextValue {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error('useProgress must be used inside ProgressProvider');
  return ctx;
}
