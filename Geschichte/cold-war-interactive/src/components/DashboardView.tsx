import React from 'react';
import {
  Activity,
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Flame,
  Image,
  Mic,
  Shuffle,
  Target
} from 'lucide-react';
import { HistoricalEvent, NavTab, UserProgress } from '../types';
import { PHASES, XP_LEVELS } from '../data/phasesAndMeta';
import { CARICATURES } from '../data/caricatures';
import { FLASHCARDS } from '../data/quizzesAndCards';
import { InternalLink } from './InternalLink';

interface DashboardViewProps {
  events: HistoricalEvent[];
  progress: UserProgress;
  onNavigate: (tab: NavTab) => void;
  onOpenEvent: (eventId: string) => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  events,
  progress,
  onNavigate,
  onOpenEvent
}) => {
  const totalEvents = events.length;
  const completedCount = progress.completedEvents.length;
  const percentComplete = Math.round((completedCount / totalEvents) * 100);

  const currentLevel =
    [...XP_LEVELS].reverse().find((lvl) => progress.xp >= lvl.minXp) || XP_LEVELS[0];
  const nextLevel = XP_LEVELS.find((lvl) => lvl.minXp > progress.xp);
  const xpToNext = nextLevel ? nextLevel.minXp - progress.xp : 0;

  const remainingExamEvents = events.filter(
    (e) => e.examRelevant && !progress.completedEvents.includes(e.id)
  );

  const reviewCardsCount = Object.values(progress.flashcardStatus).filter(
    (s) => s === 'review' || s === 'unknown'
  ).length;
  const knownCardsCount = Object.values(progress.flashcardStatus).filter((s) => s === 'known').length;

  const nextUnfinished = events.find((e) => !progress.completedEvents.includes(e.id));

  const handleContinueLearning = () => {
    if (nextUnfinished) {
      onOpenEvent(nextUnfinished.id);
    } else {
      onNavigate('timeline');
    }
  };

  const handleRandomEvent = () => {
    const pool = remainingExamEvents.length > 0 ? remainingExamEvents : events;
    const random = pool[Math.floor(Math.random() * pool.length)];
    onOpenEvent(random.id);
  };

  return (
    <div className="space-y-6">
      {/* Hero Banner */}
      <div className="rounded-2xl bg-gradient-to-br from-[#0f2544] via-[#16345e] to-[#1e4068] text-white p-6 sm:p-8 shadow-md">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-amber-400/20 text-amber-300 border border-amber-400/30">
              Abitur Hessen 2027 · Q3 · Mündliche Prüfung
            </span>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
              Cold War Interactive
            </h1>
            <p className="text-slate-200 text-sm sm:text-base leading-relaxed">
              Verstehe den Kalten Krieg (1945–1991) Schritt für Schritt: interaktiver Zeitstrahl,
              deine 5 echten Prüfungskarikaturen, deine Fieberkurve im Vergleich und realistische
              Prüfungssimulation – komplett offline im Browser gespeichert.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col gap-2.5 shrink-0">
            <InternalLink
              target={nextUnfinished ? { tab: 'timeline', eventId: nextUnfinished.id } : { tab: 'timeline' }}
              onNavigate={handleContinueLearning}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-sm transition shadow-sm cursor-pointer"
            >
              Weiterlernen
              <ArrowRight className="w-4 h-4" />
            </InternalLink>
            <button
              onClick={handleRandomEvent}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-sm border border-white/20 transition cursor-pointer"
            >
              <Shuffle className="w-4 h-4" />
              Zufälliges Ereignis lernen
            </button>
            <InternalLink
              target={{ tab: 'exam' }}
              onNavigate={() => onNavigate('exam')}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-rose-500 hover:bg-rose-400 text-white font-semibold text-sm transition cursor-pointer"
            >
              <Mic className="w-4 h-4" />
              Prüfung simulieren
            </InternalLink>
          </div>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs">
          <div className="flex items-center justify-between text-slate-500 text-xs font-semibold uppercase">
            <span>Lernfortschritt</span>
            <Target className="w-4 h-4 text-[#0f2544]" />
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-3xl font-bold text-slate-900">{percentComplete}%</span>
            <span className="text-xs text-slate-500">
              ({completedCount}/{totalEvents} Ereignisse)
            </span>
          </div>
          <div className="mt-3 h-2 w-full bg-slate-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-[#0f2544] transition-all duration-500"
              style={{ width: `${percentComplete}%` }}
            />
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs">
          <div className="flex items-center justify-between text-slate-500 text-xs font-semibold uppercase">
            <span>Lernstufe & XP</span>
            <Award className="w-4 h-4 text-amber-500" />
          </div>
          <div className="mt-2 flex items-center gap-2">
            <span className="text-2xl">{currentLevel.badge}</span>
            <div>
              <p className="font-bold text-slate-900 leading-tight">{currentLevel.title}</p>
              <p className="text-xs text-slate-500">
                {progress.xp} XP {nextLevel ? `· noch ${xpToNext} XP bis ${nextLevel.title}` : '· Höchste Stufe!'}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs">
          <div className="flex items-center justify-between text-slate-500 text-xs font-semibold uppercase">
            <span>Karikaturen trainiert</span>
            <Image className="w-4 h-4 text-teal-600" />
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-3xl font-bold text-slate-900">
              {progress.caricatureTrained.length}/{CARICATURES.length}
            </span>
            <span className="text-xs text-slate-500">Prüfungs-Karikaturen</span>
          </div>
          <InternalLink
            target={{ tab: 'caricatures' }}
            onNavigate={() => onNavigate('caricatures')}
            className="inline-block mt-2 text-xs font-semibold text-teal-700 hover:underline cursor-pointer"
          >
            Zum Karikaturen-Trainer →
          </InternalLink>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs">
          <div className="flex items-center justify-between text-slate-500 text-xs font-semibold uppercase">
            <span>Karteikarten</span>
            <BookOpen className="w-4 h-4 text-indigo-600" />
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-3xl font-bold text-slate-900">
              {knownCardsCount}/{FLASHCARDS.length}
            </span>
            <span className="text-xs text-slate-500">sicher gewusst</span>
          </div>
          <p className="mt-1 text-xs text-amber-700 font-medium">
            {reviewCardsCount > 0
              ? `${reviewCardsCount} Karten zum Wiederholen`
              : 'Starte deine erste Karteikarten-Runde!'}
          </p>
        </div>
      </div>

      {/* Phase Progress + Open Events */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-xs">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-slate-900">Fortschritt nach historischen Phasen</h2>
            <InternalLink
              target={{ tab: 'timeline' }}
              onNavigate={() => onNavigate('timeline')}
              className="text-xs font-semibold text-[#0f2544] hover:underline cursor-pointer"
            >
              Zeitstrahl öffnen →
            </InternalLink>
          </div>
          <div className="space-y-3.5">
            {PHASES.map((phase) => {
              const phaseEvents = events.filter((e) => e.phase === phase.id);
              const done = phaseEvents.filter((e) => progress.completedEvents.includes(e.id)).length;
              const pct = phaseEvents.length > 0 ? Math.round((done / phaseEvents.length) * 100) : 0;
              return (
                <div key={phase.id} className="space-y-1">
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <span className={`px-2 py-0.5 rounded text-xs font-bold ${phase.badgeBg}`}>
                        {phase.years}
                      </span>
                      <span className="font-semibold text-slate-800">{phase.title}</span>
                    </div>
                    <span className="text-xs font-semibold text-slate-600">
                      {done}/{phaseEvents.length} ({pct}%)
                    </span>
                  </div>
                  <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{ width: `${pct}%`, backgroundColor: phase.color }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right column: Wissenslücken & Offene Prüfungsereignisse */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs">
            <h2 className="text-lg font-bold text-slate-900 mb-3 flex items-center gap-2">
              <Flame className="w-5 h-5 text-rose-500" />
              Nächste Pflicht-Ereignisse
            </h2>
            {remainingExamEvents.length === 0 ? (
              <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-sm flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                Stark! Du hast alle prüfungsrelevanten Ereignisse bearbeitet.
              </div>
            ) : (
              <div className="space-y-2">
                {remainingExamEvents.slice(0, 5).map((ev) => (
                  <InternalLink
                    key={ev.id}
                    target={{ tab: 'timeline', eventId: ev.id }}
                    onNavigate={() => onOpenEvent(ev.id)}
                    className="w-full p-3 rounded-xl border border-slate-200 hover:border-[#0f2544] hover:bg-slate-50 flex items-center justify-between text-left transition cursor-pointer"
                  >
                    <div>
                      <span className="text-xs font-bold text-amber-700">{ev.year}</span>
                      <p className="text-sm font-semibold text-slate-900">{ev.title}</p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-400 shrink-0" />
                  </InternalLink>
                ))}
              </div>
            )}
          </div>

          {/* Quiz History & Quick Fever Curve Link */}
          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-4">
            <h2 className="text-lg font-bold text-slate-900">Letzte Quiz-Ergebnisse</h2>
            {progress.quizScores.length === 0 ? (
              <p className="text-sm text-slate-500">
                Noch kein Quiz abgeschlossen. Teste dein Wissen im Bereich <strong>Quiz & Challenges</strong>!
              </p>
            ) : (
              <div className="space-y-2">
                {progress.quizScores.slice(0, 3).map((q, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between text-sm p-2.5 rounded-lg bg-slate-50 border border-slate-100"
                  >
                    <div>
                      <span className="font-semibold text-slate-800">{q.mode}</span>
                      <span className="text-xs text-slate-500 block">{q.date}</span>
                    </div>
                    <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-[#0f2544] text-white">
                      {q.score}/{q.total}
                    </span>
                  </div>
                ))}
              </div>
            )}

            <InternalLink
              target={{ tab: 'fevercurve' }}
              onNavigate={() => onNavigate('fevercurve')}
              className="w-full py-2.5 px-4 rounded-xl bg-teal-50 hover:bg-teal-100 border border-teal-200 text-teal-900 font-semibold text-sm flex items-center justify-center gap-2 transition cursor-pointer"
            >
              <Activity className="w-4 h-4" />
              Interaktive Fieberkurve ansehen
            </InternalLink>
          </div>
        </div>
      </div>
    </div>
  );
};
