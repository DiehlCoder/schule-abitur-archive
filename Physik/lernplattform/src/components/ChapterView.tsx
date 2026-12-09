import React, { useState } from 'react';
import {
  Target,
  Sparkles,
  BookOpen,
  Sliders,
  Sigma,
  Award,
  CheckSquare,
  AlertTriangle,
  CheckCircle2,
  Clock,
  ArrowRight,
} from 'lucide-react';
import type { ChapterData, ChapterStatus } from '../types/learning';
import { MathText, Formula } from './MathText';
import { SourceBadge } from './SourceBadge';
import { SimulationRenderer } from './simulations/SimulationRegistry';
import { ExerciseCard } from './ExerciseCard';
import { VideoSection } from './VideoSection';
import { useProgress } from '../context/ProgressContext';

interface ChapterViewProps {
  chapter: ChapterData;
  onOpenFile: (file: { label: string; path: string }) => void;
  onNextChapter?: () => void;
}

const SECTION_TABS = [
  { id: 'all', label: 'Komplettansicht' },
  { id: 'A', label: 'A · Lernziele' },
  { id: 'B', label: 'B · Einstieg' },
  { id: 'C', label: 'C · Theorie' },
  { id: 'D', label: 'D · Simulation' },
  { id: 'E', label: 'E · Formeln' },
  { id: 'F', label: 'F · Klausurwissen' },
  { id: 'G', label: 'G · Übungen' },
  { id: 'V', label: 'Videos zum Thema' },
] as const;

export const ChapterView: React.FC<ChapterViewProps> = ({ chapter, onOpenFile, onNextChapter }) => {
  const { progress, setChapterStatus } = useProgress();
  const [activeTab, setActiveTab] = useState<(typeof SECTION_TABS)[number]['id']>('all');

  const status: ChapterStatus = progress.chapterStatus[chapter.id] ?? 'not_started';

  const relevanceBadge =
    chapter.relevance === 'sehr_hoch'
      ? { label: 'Sehr hohe Klausurrelevanz', cls: 'bg-rose-500/10 text-rose-600 dark:text-rose-300 border-rose-500/25' }
      : chapter.relevance === 'hoch'
      ? { label: 'Hohe Klausurrelevanz', cls: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-300 border-emerald-500/25' }
      : { label: 'Klausurrelevanz mit Lehrkraft klären', cls: 'bg-amber-500/10 text-amber-700 dark:text-amber-300 border-amber-500/30' };

  const show = (id: string) => activeTab === 'all' || activeTab === id;

  return (
    <div className="max-w-5xl mx-auto space-y-6 pb-16">
      {/* Chapter Header */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#121721] p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-2.5 py-0.5 text-xs font-mono font-bold rounded-lg bg-indigo-600 text-white">
              Kapitel {chapter.number}
            </span>
            <span className={`px-2.5 py-0.5 text-xs font-medium rounded-full border ${relevanceBadge.cls}`}>
              {relevanceBadge.label}
            </span>
            <span className="px-2.5 py-0.5 text-xs rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
              {chapter.curricularTag}
            </span>
            <span className="inline-flex items-center gap-1 text-xs text-slate-500">
              <Clock className="w-3.5 h-3.5" /> ~{chapter.estimatedMinutes} min
            </span>
          </div>

          {/* Status Selector */}
          <div className="inline-flex rounded-xl border border-slate-200 dark:border-slate-700 p-0.5 bg-slate-100 dark:bg-slate-900 text-xs">
            {(
              [
                ['not_started', 'Offen'],
                ['in_progress', 'In Arbeit'],
                ['mastered', 'Beherrscht'],
              ] as const
            ).map(([s, label]) => (
              <button
                key={s}
                type="button"
                onClick={() => setChapterStatus(chapter.id, s)}
                className={`px-2.5 py-1 rounded-lg font-medium transition-colors ${
                  status === s
                    ? s === 'mastered'
                      ? 'bg-emerald-600 text-white'
                      : s === 'in_progress'
                      ? 'bg-indigo-600 text-white'
                      : 'bg-slate-700 text-white'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
            {chapter.title}
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">{chapter.subtitle}</p>
        </div>

        {chapter.relevance === 'klaeren' && (
          <div className="flex items-start gap-2.5 rounded-xl bg-amber-500/10 border border-amber-500/30 p-3.5 text-xs text-amber-800 dark:text-amber-200">
            <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{chapter.relevanceNote}</span>
          </div>
        )}

        {/* Section Filter Bar */}
        <div className="flex flex-wrap gap-1.5 pt-2 border-t border-slate-200 dark:border-slate-800">
          {SECTION_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                activeTab === tab.id
                  ? 'bg-indigo-600 text-white'
                  : 'bg-slate-100 dark:bg-slate-800/80 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-800'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* A. Lernziele */}
      {show('A') && (
        <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#121721] p-6 space-y-4">
          <div className="flex items-center gap-2.5">
            <Target className="w-5 h-5 text-indigo-500" />
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">A · Lernziele & Voraussetzungen</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/70 dark:border-slate-800 p-4 space-y-2">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-indigo-500">
                Nach diesem Kapitel kannst du…
              </h3>
              <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-200">
                {chapter.learningGoals.canDo.map((item, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    <MathText text={item} />
                  </li>
                ))}
              </ul>
            </div>
            <div className="space-y-4">
              <div className="rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/70 dark:border-slate-800 p-4 space-y-2">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Benötigte Vorkenntnisse
                </h3>
                <ul className="list-disc list-inside space-y-1 text-sm text-slate-700 dark:text-slate-300">
                  {chapter.learningGoals.prerequisites.map((p, i) => (
                    <li key={i}>
                      <MathText text={p} />
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-xl bg-indigo-500/10 border border-indigo-500/20 p-4 text-sm text-slate-700 dark:text-slate-200">
                <span className="font-semibold text-indigo-600 dark:text-indigo-300">Klausurbedeutung: </span>
                <MathText text={chapter.learningGoals.examImportance} />
              </div>
            </div>
          </div>
        </section>
      )}

      {/* B. Intuitiver Einstieg */}
      {show('B') && (
        <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#121721] p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <Sparkles className="w-5 h-5 text-amber-500" />
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">B · Intuitiver Einstieg</h2>
            </div>
            <SourceBadge source={chapter.intuitiveIntro.source} onOpenFile={onOpenFile} />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
            <div className="rounded-xl bg-amber-500/5 border border-amber-500/20 p-4 space-y-1.5">
              <div className="text-xs font-semibold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                Alltagsbeispiel
              </div>
              <p className="text-slate-700 dark:text-slate-200">
                <MathText text={chapter.intuitiveIntro.everydayExample} />
              </p>
            </div>
            <div className="rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/70 dark:border-slate-800 p-4 space-y-1.5">
              <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Physikalisches Problem
              </div>
              <p className="text-slate-700 dark:text-slate-200">
                <MathText text={chapter.intuitiveIntro.physicalProblem} />
              </p>
            </div>
            <div className="rounded-xl bg-indigo-500/5 border border-indigo-500/20 p-4 space-y-1.5">
              <div className="text-xs font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                Warum ist das relevant?
              </div>
              <p className="text-slate-700 dark:text-slate-200">
                <MathText text={chapter.intuitiveIntro.whyRelevant} />
              </p>
            </div>
          </div>
        </section>
      )}

      {/* C. Theoretische Erklärung */}
      {show('C') && (
        <section className="space-y-4">
          <div className="flex items-center gap-2.5 px-1">
            <BookOpen className="w-5 h-5 text-indigo-500" />
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">C · Theoretische Erklärung (Schritt für Schritt)</h2>
          </div>
          {chapter.theory.map((block, idx) => (
            <div
              key={idx}
              className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#121721] p-6 space-y-3.5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span
                    className={`px-2 py-0.5 text-[11px] font-semibold uppercase rounded-md ${
                      block.level === 'lk'
                        ? 'bg-purple-500/15 text-purple-600 dark:text-purple-300'
                        : block.level === 'vertiefung'
                        ? 'bg-sky-500/15 text-sky-600 dark:text-sky-300'
                        : 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-300'
                    }`}
                  >
                    {block.level === 'lk' ? 'LK-Niveau' : block.level === 'vertiefung' ? 'Vertiefung' : 'Grundlagen'}
                  </span>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white">
                    <MathText text={block.heading} />
                  </h3>
                </div>
                <SourceBadge source={block.source} onOpenFile={onOpenFile} />
              </div>

              {block.paragraphs.map((p, pi) => (
                <p key={pi} className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                  <MathText text={p} />
                </p>
              ))}

              {block.bulletPoints && (
                <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-200 pl-1">
                  {block.bulletPoints.map((bp, bi) => (
                    <li key={bi} className="flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 mt-2 shrink-0" />
                      <span>
                        <MathText text={bp} />
                      </span>
                    </li>
                  ))}
                </ul>
              )}

              {block.callout && (
                <div
                  className={`rounded-xl p-4 border text-sm ${
                    block.callout.type === 'achtung'
                      ? 'bg-rose-500/10 border-rose-500/30 text-slate-800 dark:text-slate-100'
                      : block.callout.type === 'merksatz'
                      ? 'bg-indigo-500/10 border-indigo-500/30 text-slate-800 dark:text-slate-100'
                      : 'bg-amber-500/10 border-amber-500/30 text-slate-800 dark:text-slate-100'
                  }`}
                >
                  <div className="font-semibold text-xs uppercase tracking-wider mb-1 text-indigo-600 dark:text-indigo-300">
                    {block.callout.title}
                  </div>
                  <MathText text={block.callout.content} />
                </div>
              )}
            </div>
          ))}
        </section>
      )}

      {/* D. Visualisierungen & Simulationen */}
      {show('D') && chapter.simulationIds.length > 0 && (
        <section className="space-y-4">
          <div className="flex items-center gap-2.5 px-1">
            <Sliders className="w-5 h-5 text-indigo-500" />
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">D · Interaktive Visualisierung & Simulation</h2>
          </div>
          {chapter.simulationIds.map((simId) => (
            <SimulationRenderer key={simId} id={simId} />
          ))}
        </section>
      )}

      {/* E. Formelsammlung */}
      {show('E') && (
        <section className="space-y-4">
          <div className="flex items-center gap-2.5 px-1">
            <Sigma className="w-5 h-5 text-indigo-500" />
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">E · Formelsammlung & Rechenbeispiele</h2>
          </div>
          {chapter.formulas.map((f) => (
            <div
              key={f.id}
              className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#121721] p-6 space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-base font-bold text-slate-900 dark:text-white">{f.title}</h3>
                  <span
                    className={`px-2 py-0.5 text-[11px] font-semibold rounded-full ${
                      f.inIQB
                        ? 'bg-sky-500/15 text-sky-600 dark:text-sky-300'
                        : 'bg-rose-500/15 text-rose-600 dark:text-rose-300'
                    }`}
                  >
                    {f.inIQB ? 'In IQB-Formelsammlung' : 'Auswendig lernen (nicht in IQB!)'}
                  </span>
                </div>
                <SourceBadge source={f.source} onOpenFile={onOpenFile} />
              </div>

              <div className="rounded-xl bg-slate-50 dark:bg-[#0d1118] border border-slate-200 dark:border-slate-800 px-4 py-3 text-center">
                <Formula tex={f.tex} display className="text-lg" />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                <div className="space-y-1.5">
                  <div className="font-semibold uppercase tracking-wider text-slate-500">Variablen & SI-Einheiten</div>
                  <div className="space-y-1">
                    {f.variables.map((v, i) => (
                      <div key={i} className="flex items-center justify-between gap-2 py-1 border-b border-slate-100 dark:border-slate-800/80">
                        <span>
                          <Formula tex={v.symbol} className="font-semibold mr-1.5" />
                          <span className="text-slate-600 dark:text-slate-300">{v.meaning}</span>
                        </span>
                        <span className="font-mono text-indigo-500 shrink-0">
                          [<Formula tex={v.unit} />]
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-3">
                  <div>
                    <div className="font-semibold uppercase tracking-wider text-slate-500 mb-1">Wichtige Umstellungen</div>
                    <div className="flex flex-wrap gap-2">
                      {f.rearrangements.map((r, i) => (
                        <span
                          key={i}
                          className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800/90 text-slate-800 dark:text-slate-200"
                        >
                          <Formula tex={r} />
                        </span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <div className="font-semibold uppercase tracking-wider text-slate-500 mb-1">Gültigkeitsbedingungen</div>
                    <p className="text-slate-600 dark:text-slate-300">
                      <MathText text={f.validity} />
                    </p>
                  </div>
                </div>
              </div>

              {/* Concrete Example */}
              <div className="rounded-xl bg-emerald-500/5 border border-emerald-500/20 p-4 text-xs space-y-1.5">
                <div className="font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                  Rechenbeispiel
                </div>
                <div>
                  <strong>Gegeben: </strong>
                  <Formula tex={f.example.given} />
                </div>
                <div>
                  <strong>Rechnung: </strong>
                  <Formula tex={f.example.calculation} />
                </div>
                <div>
                  <strong>Ergebnis: </strong>
                  <Formula tex={f.example.result} className="font-semibold text-emerald-600 dark:text-emerald-300" />
                </div>
              </div>

              {/* Common mistakes */}
              <div className="rounded-xl bg-rose-500/5 border border-rose-500/20 p-3.5 text-xs space-y-1">
                <div className="font-semibold uppercase tracking-wider text-rose-600 dark:text-rose-400">
                  Typische Fehler
                </div>
                <ul className="list-disc list-inside space-y-0.5 text-slate-700 dark:text-slate-300">
                  {f.commonMistakes.map((m, i) => (
                    <li key={i}>
                      <MathText text={m} />
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </section>
      )}

      {/* F. Klausurwissen */}
      {show('F') && (
        <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#121721] p-6 space-y-5">
          <div className="flex items-center gap-2.5">
            <Award className="w-5 h-5 text-indigo-500" />
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">F · Klausurwissen & LK-Erwartungshorizont</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2.5">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">Zentrale Definitionen</h3>
              {chapter.examKnowledge.definitions.map((d, i) => (
                <div key={i} className="rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/70 dark:border-slate-800 p-3.5 space-y-1.5 text-sm">
                  <div className="flex items-center justify-between gap-2">
                    <strong className="text-slate-900 dark:text-white">
                      <MathText text={d.term} />
                    </strong>
                    <SourceBadge source={d.source} onOpenFile={onOpenFile} />
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-300">
                    <MathText text={d.definition} />
                  </p>
                </div>
              ))}
            </div>

            <div className="space-y-2.5">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">Operatoren & Erwartung</h3>
              {chapter.examKnowledge.operators.map((op, i) => (
                <div key={i} className="rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/70 dark:border-slate-800 p-3.5 text-xs space-y-1">
                  <div className="font-semibold text-indigo-600 dark:text-indigo-400">{op.operator}</div>
                  <p className="text-slate-600 dark:text-slate-300">
                    <MathText text={op.expectation} />
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div className="rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/70 dark:border-slate-800 p-4 space-y-1.5">
              <div className="font-semibold uppercase tracking-wider text-slate-500">Typische Klausuraufgaben</div>
              <ul className="list-disc list-inside space-y-1 text-slate-700 dark:text-slate-300">
                {chapter.examKnowledge.typicalTasks.map((t, i) => (
                  <li key={i}>
                    <MathText text={t} />
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-xl bg-rose-500/5 border border-rose-500/20 p-4 space-y-1.5">
              <div className="font-semibold uppercase tracking-wider text-rose-600 dark:text-rose-400">
                Häufige Denk- & Rechenfehler
              </div>
              <ul className="list-disc list-inside space-y-1 text-slate-700 dark:text-slate-300">
                {chapter.examKnowledge.commonErrors.map((e, i) => (
                  <li key={i}>
                    <MathText text={e} />
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="rounded-xl bg-indigo-500/10 border border-indigo-500/25 p-4 text-sm text-slate-800 dark:text-slate-100">
            <strong className="text-indigo-600 dark:text-indigo-300">Was im hessischen LK erwartet wird: </strong>
            <MathText text={chapter.examKnowledge.lkExpectation} />
          </div>
        </section>
      )}

      {/* G. Übungen */}
      {show('G') && (
        <section className="space-y-4">
          <div className="flex items-center gap-2.5 px-1">
            <CheckSquare className="w-5 h-5 text-indigo-500" />
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              G · Interaktive Übungen (3 Schwierigkeitsstufen)
            </h2>
          </div>
          {chapter.exercises.map((ex) => (
            <ExerciseCard key={ex.id} exercise={ex} onOpenFile={onOpenFile} />
          ))}
        </section>
      )}

      {/* Videos zum Thema */}
      {show('V') && <VideoSection chapterId={chapter.id} />}

      {/* Bottom CTA */}
      {onNextChapter && (
        <div className="flex justify-end pt-2">
          <button
            type="button"
            onClick={onNextChapter}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium transition-colors"
          >
            Weiter zum nächsten Kapitel
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
};
