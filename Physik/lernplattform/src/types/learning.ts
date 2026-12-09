export type ChapterStatus = 'not_started' | 'in_progress' | 'mastered';

export type SourceKind =
  | 'unterricht'
  | 'iqb'
  | 'kcgo_lk'
  | 'ergaenzung'
  | 'eigene_uebung';

export interface SourceRef {
  label: string;
  file?: string; // relative to Physik/ e.g. "Wellen/Tafelbilder/14_11_2026.jpeg"
  kind: SourceKind;
}

export interface FormulaEntry {
  id: string;
  title: string;
  tex: string;
  variables: { symbol: string; meaning: string; unit: string }[];
  rearrangements: string[];
  validity: string;
  inIQB: boolean;
  example: {
    given: string;
    calculation: string;
    result: string;
  };
  commonMistakes: string[];
  source: SourceRef;
}

export interface TheoryBlock {
  heading: string;
  level: 'grundlagen' | 'vertiefung' | 'lk';
  paragraphs: string[];
  bulletPoints?: string[];
  callout?: {
    type: 'merksatz' | 'achtung' | 'zusammenhang';
    title: string;
    content: string;
  };
  source: SourceRef;
}

export type ExerciseDifficulty = 1 | 2 | 3; // 1=Grundlagen, 2=Anwendung/Transfer, 3=LK-Anspruch

export interface ExerciseItem {
  id: string;
  chapterId: string;
  title: string;
  difficulty: ExerciseDifficulty;
  kind: 'numeric' | 'choice' | 'text';
  cognitiveType: 'knowledge' | 'understanding';
  isOriginal: boolean;
  source: SourceRef;
  prompt: string;
  given?: string[];
  sought?: string[];
  // Numeric validation
  expectedValue?: number;
  tolerancePercent?: number;
  unit?: string;
  // Choice validation
  options?: string[];
  correctOptionIndex?: number;
  // Rubric / text self-check
  rubricCriteria?: { label: string; points: number }[];
  hints: string[];
  solutionSteps: string[];
  explanationWhy: string;
  maxPoints: number;
  errorTag: string;
}

export interface ChapterData {
  id: string;
  number: string;
  shortTitle: string;
  title: string;
  subtitle: string;
  relevance: 'sehr_hoch' | 'hoch' | 'klaeren';
  relevanceNote: string;
  curricularTag: string;
  estimatedMinutes: number;
  simulationIds: string[];
  // A. Lernziele
  learningGoals: {
    canDo: string[];
    prerequisites: string[];
    examImportance: string;
  };
  // B. Intuitiver Einstieg
  intuitiveIntro: {
    everydayExample: string;
    physicalProblem: string;
    whyRelevant: string;
    source: SourceRef;
  };
  // C. Theoretische Erklärung
  theory: TheoryBlock[];
  // E. Formelsammlung
  formulas: FormulaEntry[];
  // F. Klausurwissen
  examKnowledge: {
    definitions: { term: string; definition: string; source: SourceRef }[];
    operators: { operator: string; expectation: string }[];
    typicalTasks: string[];
    commonErrors: string[];
    lkExpectation: string;
  };
  // G. Übungen
  exercises: ExerciseItem[];
}

export interface OriginalTaskItem {
  id: string;
  moduleId: string;
  moduleLabel: string;
  title: string;
  originLabel: string;
  taskFiles: { label: string; file: string }[];
  solutionFiles: { label: string; file: string }[];
  status: 'komplett' | 'teilweise' | 'ohne_loesung';
  level: string;
  relevance: string;
  promptBlocks: { label?: string; text: string; points?: string }[];
  notes?: string;
  workedSolution?: string[];
}

export interface FlashcardItem {
  id: string;
  chapterId: string;
  front: string;
  back: string;
  cognitiveType: 'knowledge' | 'understanding';
  source: SourceRef;
}

export interface CoachQuizItem {
  id: string;
  chapterId: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  cognitiveType: 'knowledge' | 'understanding';
  errorTag: string;
  source: SourceRef;
}

export interface MockExamSubtask {
  id: string;
  label: string;
  operator: string;
  prompt: string;
  points: number;
  chapterId: string;
  inputType: 'numeric' | 'text';
  expectedValue?: number;
  tolerancePercent?: number;
  unit?: string;
  rubric: { criterion: string; points: number }[];
  modelSolution: string[];
  commonPitfall: string;
}

export interface MockExam {
  id: string;
  title: string;
  subtitle: string;
  durationMinutes: number;
  totalPoints: number;
  originNote: string;
  isOwnConstruction: boolean;
  materialTitle: string;
  materialDescription: string[];
  materialSvgType: 'gitter_medium' | 'akustik_cd' | 'seifenblase_brechung';
  subtasks: MockExamSubtask[];
}

export interface MistakeRecord {
  id: string;
  chapterId: string;
  errorTag: string;
  sourceTitle: string;
  timestamp: number;
}

export interface ExamAttemptRecord {
  examId: string;
  timestamp: number;
  earnedPoints: number;
  totalPoints: number;
  weakChapterIds: string[];
}

export interface LearningProgress {
  chapterStatus: Record<string, ChapterStatus>;
  completedExercises: Record<string, { score: number; maxPoints: number; attempts: number }>;
  flashcardBox: Record<string, 'new' | 'review' | 'known'>;
  quizAnswers: Record<string, { correct: boolean; cognitiveType: 'knowledge' | 'understanding' }>;
  mistakes: MistakeRecord[];
  examAttempts: ExamAttemptRecord[];
  watchedVideos?: Record<string, boolean>;
}

export type VideoDifficulty = 'Grundlagen' | 'Mittelstufe der Oberstufe' | 'LK-Vertiefung';

export type VideoPathRole = 'einstieg' | 'vertiefung' | 'rechnen' | 'lk_fokus';

export interface VideoResource {
  id: string;
  chapterId: string;
  platform: 'YouTube' | 'Studyflix';
  youtubeId?: string;
  url: string;
  title: string;
  channel: string;
  language: 'Deutsch' | 'Englisch';
  duration: string | null; // null if not verifiable (e.g. Studyflix)
  difficulty: VideoDifficulty;
  pathStep: number;
  pathRole: VideoPathRole;
  summary: string;
  coveredAspects: string[];
  whyRecommended: string;
  scopeNote?: string; // explicitly marks partial coverage or optional supplement
  verifiedAt: string; // ISO date of live verification
  verificationStatus: 'verified';
}

export interface ChapterVideoPath {
  chapterId: string;
  pathRationale: string;
  missingTopicNote?: string;
}
