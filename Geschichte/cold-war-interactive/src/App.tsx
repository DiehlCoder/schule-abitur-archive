import React, { useEffect, useState } from 'react';
import {
  Activity,
  Award,
  BookOpen,
  Compass,
  FileText,
  HelpCircle,
  Image,
  LayoutDashboard,
  Layers,
  Menu,
  Mic,
  RotateCcw,
  X
} from 'lucide-react';
import { FlashcardStatus, NavTab, UserProgress } from './types';
import { HISTORICAL_EVENTS } from './data/events';
import { CARICATURES } from './data/caricatures';
import { XP_LEVELS } from './data/phasesAndMeta';
import { DashboardView } from './components/DashboardView';
import { TimelineView } from './components/TimelineView';
import { EventsListView, TopicWorldsView } from './components/EventsAndTopicsViews';
import { FeverCurveView } from './components/FeverCurveView';
import { QuizView } from './components/QuizView';
import { FlashcardsView } from './components/FlashcardsView';
import { CaricaturesView } from './components/CaricaturesView';
import { ExamSimView } from './components/ExamSimView';
import { InternalLink } from './components/InternalLink';
import { buildRouteUrl, parseCurrentRoute, RouteTarget } from './utils/navigation';

const STORAGE_KEY = 'cold_war_interactive_progress_v1';

const DEFAULT_PROGRESS: UserProgress = {
  xp: 0,
  completedEvents: [],
  answeredCheckQuestions: [],
  completedQuizIds: [],
  quizScores: [],
  flashcardStatus: {},
  caricatureTrained: [],
  examQuestionsDone: [],
  weakTopics: []
};

const NAV_ITEMS: { id: NavTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'timeline', label: 'Zeitstrahl', icon: Compass },
  { id: 'events', label: 'Historische Ereignisse', icon: FileText },
  { id: 'topics', label: 'Themenwelten', icon: Layers },
  { id: 'quiz', label: 'Quiz & Challenges', icon: HelpCircle },
  { id: 'flashcards', label: 'Karteikarten', icon: BookOpen },
  { id: 'caricatures', label: 'Karikaturen', icon: Image },
  { id: 'fevercurve', label: 'Fieberkurve', icon: Activity },
  { id: 'exam', label: 'Prüfungssimulation', icon: Mic }
];

export default function App() {
  const initialRoute = parseCurrentRoute();
  const [activeTab, setActiveTab] = useState<NavTab>(initialRoute.tab);
  const [selectedEventId, setSelectedEventId] = useState<string | null>(initialRoute.eventId ?? null);
  const [selectedCaricatureId, setSelectedCaricatureId] = useState<string>(
    initialRoute.caricatureId || CARICATURES[0].id
  );
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navigateTo = (target: RouteTarget, options?: { scrollTop?: boolean }) => {
    setActiveTab(target.tab);
    setSelectedEventId(target.eventId ?? null);
    if (target.caricatureId) {
      setSelectedCaricatureId(target.caricatureId);
    }
    setMobileMenuOpen(false);

    const nextUrl = buildRouteUrl(target);
    if (window.location.pathname + window.location.search !== nextUrl) {
      window.history.pushState(null, '', nextUrl);
    }

    if (options?.scrollTop !== false) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  useEffect(() => {
    const handlePopState = () => {
      const route = parseCurrentRoute();
      setActiveTab(route.tab);
      setSelectedEventId(route.eventId ?? null);
      if (route.caricatureId) {
        setSelectedCaricatureId(route.caricatureId);
      }
      setMobileMenuOpen(false);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const [progress, setProgress] = useState<UserProgress>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return { ...DEFAULT_PROGRESS, ...JSON.parse(saved) };
      }
    } catch {
      // ignore storage errors
    }
    return DEFAULT_PROGRESS;
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // ignore storage errors
    }
  }, [progress]);

  useEffect(() => {
    const handleStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY && e.newValue) {
        try {
          setProgress({ ...DEFAULT_PROGRESS, ...JSON.parse(e.newValue) });
        } catch {
          // ignore parse errors
        }
      }
    };
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  const currentLevel =
    [...XP_LEVELS].reverse().find((lvl) => progress.xp >= lvl.minXp) || XP_LEVELS[0];

  const handleOpenEvent = (eventId: string) => {
    navigateTo({ tab: 'timeline', eventId });
  };

  const handleSelectTimelineEvent = (eventId: string | null) => {
    navigateTo({ tab: 'timeline', eventId }, { scrollTop: false });
  };

  const handleSelectCaricature = (caricatureId: string) => {
    navigateTo({ tab: 'caricatures', caricatureId }, { scrollTop: false });
  };

  const handleToggleEventComplete = (eventId: string) => {
    setProgress((prev) => {
      const already = prev.completedEvents.includes(eventId);
      return {
        ...prev,
        completedEvents: already
          ? prev.completedEvents.filter((id) => id !== eventId)
          : [...prev.completedEvents, eventId],
        xp: already ? Math.max(0, prev.xp - 20) : prev.xp + 20
      };
    });
  };

  const handleAnswerCheck = (eventId: string, correct: boolean) => {
    if (!correct) return;
    setProgress((prev) => {
      if (prev.answeredCheckQuestions.includes(eventId)) return prev;
      return {
        ...prev,
        answeredCheckQuestions: [...prev.answeredCheckQuestions, eventId],
        xp: prev.xp + 15
      };
    });
  };

  const handleRecordQuizScore = (mode: string, score: number, total: number, xpEarned: number) => {
    const date = new Date().toLocaleDateString('de-DE', {
      day: '2-digit',
      month: '2-digit',
      hour: '2-digit',
      minute: '2-digit'
    });
    setProgress((prev) => ({
      ...prev,
      xp: prev.xp + xpEarned,
      quizScores: [{ date, mode, score, total }, ...prev.quizScores].slice(0, 10)
    }));
  };

  const handleRateFlashcard = (cardId: string, status: FlashcardStatus) => {
    setProgress((prev) => {
      const wasKnown = prev.flashcardStatus[cardId] === 'known';
      const xpDelta = status === 'known' && !wasKnown ? 5 : 0;
      return {
        ...prev,
        xp: prev.xp + xpDelta,
        flashcardStatus: { ...prev.flashcardStatus, [cardId]: status }
      };
    });
  };

  const handleMarkCaricatureTrained = (carId: string) => {
    setProgress((prev) => {
      const already = prev.caricatureTrained.includes(carId);
      return {
        ...prev,
        caricatureTrained: already
          ? prev.caricatureTrained.filter((id) => id !== carId)
          : [...prev.caricatureTrained, carId],
        xp: already ? Math.max(0, prev.xp - 30) : prev.xp + 30
      };
    });
  };

  const handleCompleteExamQuestion = (qId: string, _selfScore: number) => {
    setProgress((prev) => {
      const already = prev.examQuestionsDone.includes(qId);
      return {
        ...prev,
        examQuestionsDone: already ? prev.examQuestionsDone : [...prev.examQuestionsDone, qId],
        xp: already ? prev.xp : prev.xp + 25
      };
    });
  };

  const handleResetProgress = () => {
    if (window.confirm('Möchtest du deinen gesamten lokalen Lernfortschritt wirklich zurücksetzen?')) {
      setProgress(DEFAULT_PROGRESS);
    }
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-slate-50 text-slate-900">
      {/* Mobile Header */}
      <header className="lg:hidden sticky top-0 z-30 bg-[#0f2544] text-white px-4 py-3 flex items-center justify-between shadow-md">
        <div className="flex items-center gap-2">
          <span className="text-lg font-editorial font-bold tracking-tight">Cold War Interactive</span>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-xs font-bold bg-amber-400 text-slate-950 px-2.5 py-0.5 rounded-full">
            {progress.xp} XP
          </span>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 cursor-pointer"
            aria-label="Menü öffnen"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {/* Permanent Left Sidebar Navigation */}
      <aside
        className={`${
          mobileMenuOpen ? 'fixed inset-0 z-40 flex' : 'hidden'
        } lg:flex lg:sticky lg:top-0 lg:h-screen w-full lg:w-64 shrink-0 bg-[#0f2544] text-slate-100 flex-col justify-between p-4 shadow-xl overflow-y-auto`}
      >
        <div className="space-y-5">
          <div className="flex items-center justify-between px-2 pt-1">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-widest text-amber-300">
                Abitur Hessen 2027
              </p>
              <h1 className="text-xl font-editorial font-bold text-white leading-tight">
                Cold War Interactive
              </h1>
            </div>
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="lg:hidden p-1.5 rounded-lg bg-white/10 text-white cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Mini XP Status Card */}
          <div className="p-3 rounded-xl bg-white/10 border border-white/10 text-xs">
            <div className="flex items-center justify-between">
              <span className="font-bold text-amber-300 flex items-center gap-1">
                <Award className="w-3.5 h-3.5" />
                {currentLevel.title}
              </span>
              <span className="font-extrabold text-white">{progress.xp} XP</span>
            </div>
            <div className="mt-2 h-1.5 bg-slate-900/50 rounded-full overflow-hidden">
              <div
                className="h-full bg-amber-400 transition-all"
                style={{
                  width: `${Math.min(100, Math.round((progress.completedEvents.length / HISTORICAL_EVENTS.length) * 100))}%`
                }}
              />
            </div>
            <p className="mt-1 text-[11px] text-slate-300">
              {progress.completedEvents.length}/{HISTORICAL_EVENTS.length} Ereignisse verstanden
            </p>
          </div>

          {/* 9 Permanent Nav Items */}
          <nav className="space-y-1">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <InternalLink
                  key={item.id}
                  target={{ tab: item.id }}
                  onNavigate={() => navigateTo({ tab: item.id })}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold transition cursor-pointer ${
                    active
                      ? 'bg-amber-400 text-slate-950 shadow-xs'
                      : 'text-slate-200 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{item.label}</span>
                </InternalLink>
              );
            })}
          </nav>
        </div>

        <div className="pt-4 mt-4 border-t border-white/10 space-y-2 text-[11px] text-slate-400 px-2">
          <p>Fortschritt wird lokal im Browser gespeichert (100% offline).</p>
          <button
            onClick={handleResetProgress}
            className="inline-flex items-center gap-1 text-slate-300 hover:text-rose-300 transition cursor-pointer"
          >
            <RotateCcw className="w-3 h-3" /> Fortschritt zurücksetzen
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 min-w-0 p-4 sm:p-6 lg:p-8 max-w-6xl mx-auto w-full">
        {activeTab === 'dashboard' && (
          <DashboardView
            events={HISTORICAL_EVENTS}
            progress={progress}
            onNavigate={(tab) => navigateTo({ tab })}
            onOpenEvent={handleOpenEvent}
          />
        )}

        {activeTab === 'timeline' && (
          <TimelineView
            events={HISTORICAL_EVENTS}
            progress={progress}
            selectedEventId={selectedEventId}
            onSelectEvent={handleSelectTimelineEvent}
            onToggleComplete={handleToggleEventComplete}
            onAnswerCheck={handleAnswerCheck}
          />
        )}

        {activeTab === 'events' && (
          <EventsListView
            events={HISTORICAL_EVENTS}
            progress={progress}
            onOpenEvent={handleOpenEvent}
          />
        )}

        {activeTab === 'topics' && <TopicWorldsView />}

        {activeTab === 'quiz' && <QuizView onRecordScore={handleRecordQuizScore} />}

        {activeTab === 'flashcards' && (
          <FlashcardsView
            statusMap={progress.flashcardStatus}
            onRateCard={handleRateFlashcard}
          />
        )}

        {activeTab === 'caricatures' && (
          <CaricaturesView
            events={HISTORICAL_EVENTS}
            trainedIds={progress.caricatureTrained}
            selectedCaricatureId={selectedCaricatureId}
            onSelectCaricature={handleSelectCaricature}
            onMarkTrained={handleMarkCaricatureTrained}
            onOpenEvent={handleOpenEvent}
          />
        )}

        {activeTab === 'fevercurve' && <FeverCurveView onOpenEvent={handleOpenEvent} />}

        {activeTab === 'exam' && (
          <ExamSimView
            doneQuestionIds={progress.examQuestionsDone}
            onCompleteQuestion={handleCompleteExamQuestion}
          />
        )}
      </main>
    </div>
  );
}
