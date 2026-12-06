export type NavTab =
  | 'dashboard'
  | 'timeline'
  | 'events'
  | 'topics'
  | 'quiz'
  | 'flashcards'
  | 'caricatures'
  | 'fevercurve'
  | 'exam';

export type PhaseId =
  | 'phase1'
  | 'phase2'
  | 'phase3'
  | 'phase4'
  | 'phase5'
  | 'phase6';

export type EventCategory =
  | 'crises'
  | 'proxy'
  | 'arms'
  | 'germany'
  | 'detente'
  | 'treaties'
  | 'end';

export type MapType =
  | 'germany-division'
  | 'berlin-airlift'
  | 'nato-warsaw'
  | 'korea'
  | 'vietnam'
  | 'cuba'
  | 'afghanistan'
  | 'none';

export interface HistoricalEvent {
  id: string;
  year: string;
  sortYear: number;
  title: string;
  phase: PhaseId;
  categories: EventCategory[];
  examRelevant: boolean;
  sourceTag: 'Schulbuch & Unterricht' | 'Abitur Hessen 2027' | 'Ergänzendes Hintergrundwissen';
  textbookRef?: string;
  tensionLevel: number; // -10 to +10 didactic scale
  mapType: MapType;
  imageCaption: string;
  // Ebene 1: Das muss ich wissen
  whatHappened: string;
  causes: string[];
  consequences: string[];
  whyImportant: string;
  merksatz: string;
  actors: string[];
  relatedIds: string[];
  // Cause-effect mini chain
  causeEffectChain?: string[];
  // Ebene 2: Zusatzwissen (aufklappbar)
  deepDive: {
    context: string;
    details: string[];
    controversy?: string;
  };
  // Inline check question
  checkQuestion: {
    question: string;
    options: string[];
    correctIndex: number;
    explanation: string;
  };
}

export interface GlossaryTerm {
  term: string;
  shortDef: string;
  example: string;
}

export interface FeverPoint {
  id: string;
  year: string;
  label: string;
  originalTemp: number | null; // null if missing in user's original poster
  improvedTemp: number;
  status: 'Bestand' | 'Korrektur/Präzisierung' | 'Ergänzung';
  phaseLabel: string;
  whyUpOrDown: string;
  originalNote?: string;
  correctionNote?: string;
  relatedEventId?: string;
}

export interface CaricatureItem {
  id: string;
  number: string;
  title: string;
  artistAndDate: string;
  imagePath: string;
  imageNote?: string;
  feverTemp: string;
  relatedEventIds: string[];
  keySymbols: { symbol: string; meaning: string }[];
  steps: {
    einleitung: string;
    beschreibung: string;
    analyse: string;
    einordnung: string;
    intention: string;
    bewertung: string;
    fazit: string;
  };
  sampleSpeech: string;
  examinerQuestions: { question: string; answer: string }[];
}

export interface FlashcardItem {
  id: string;
  category: 'Fachbegriff' | 'Person' | 'Jahreszahl' | 'Vertrag' | 'Ursache & Folge';
  front: string;
  back: string;
  example: string;
}

export type Difficulty = 'Einfach' | 'Mittel' | 'Anspruchsvoll';

export interface McQuizQuestion {
  id: string;
  difficulty: Difficulty;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  topic: string;
}

export interface TrueFalseQuestion {
  id: string;
  difficulty: Difficulty;
  statement: string;
  isTrue: boolean;
  explanation: string;
}

export interface CauseEffectItem {
  id: string;
  difficulty: Difficulty;
  cause: string;
  effect: string;
  explanation: string;
}

export interface ChronologyChallenge {
  id: string;
  title: string;
  difficulty: Difficulty;
  items: { id: string; year: string; label: string; order: number }[];
}

export interface DecisionScenario {
  id: string;
  title: string;
  year: string;
  role: string;
  difficulty: Difficulty;
  situation: string;
  choices: {
    id: string;
    label: string;
    isHistorical: boolean;
    outcome: string;
    historicalNote: string;
  }[];
}

export interface OralExamQuestion {
  id: string;
  category: string;
  question: string;
  followUp: string;
  modelAnswer: string;
  examinerGoal: string;
  requiredTerms: string[];
}

export type FlashcardStatus = 'known' | 'review' | 'unknown';

export interface UserProgress {
  xp: number;
  completedEvents: string[];
  answeredCheckQuestions: string[];
  completedQuizIds: string[];
  quizScores: { date: string; mode: string; score: number; total: number }[];
  flashcardStatus: Record<string, FlashcardStatus>;
  caricatureTrained: string[];
  examQuestionsDone: string[];
  weakTopics: string[];
}
