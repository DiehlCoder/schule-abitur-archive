import React from 'react';
import {
  ArrowRight,
  BookOpen,
  Brain,
  CheckCircle2,
  ClipboardCheck,
  FileText,
  Sparkles,
  AlertTriangle,
  Youtube,
} from 'lucide-react';
import { CHAPTERS } from '../data/chapters';
import { ORIGINAL_TASKS } from '../data/originalTasks';
import { VIDEO_LIBRARY } from '../data/videoLibrary';
import { useProgress } from '../context/ProgressContext';

interface DashboardViewProps {
  onSelectChapter: (chapterId: string) => void;
  onNavigate: (view: 'originals' | 'videos' | 'coach' | 'exam') => void;
  onOpenFile: (file: { label: string; path: string }) => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  onSelectChapter,
  onNavigate,
  onOpenFile,
}) => {
  const { progress } = useProgress();

  const masteredCount = CHAPTERS.filter((c) => progress.chapterStatus[c.id] === 'mastered').length;
  const totalExercises = CHAPTERS.reduce((acc, c) => acc + c.exercises.length, 0);
  const solvedExercises = Object.values(progress.completedExercises).filter(
    (e) => e.score >= e.maxPoints
  ).length;

  const overallPercent = Math.round(
    ((masteredCount / CHAPTERS.length) * 0.5 + (solvedExercises / Math.max(1, totalExercises)) * 0.5) * 100
  );

  // Smart recommendation: prioritize high-relevance unmastered chapter or chapter with most mistakes
  const mistakeCountByChapter: Record<string, number> = {};
  for (const m of progress.mistakes) {
    mistakeCountByChapter[m.chapterId] = (mistakeCountByChapter[m.chapterId] ?? 0) + 1;
  }

  const recommendedChapter =
    CHAPTERS.find((c) => (mistakeCountByChapter[c.id] ?? 0) >= 2 && progress.chapterStatus[c.id] !== 'mastered') ??
    CHAPTERS.find((c) => c.relevance === 'sehr_hoch' && progress.chapterStatus[c.id] !== 'mastered') ??
    CHAPTERS.find((c) => progress.chapterStatus[c.id] !== 'mastered') ??
    CHAPTERS[0];

  // Knowledge vs understanding ratio
  const quizEntries = Object.values(progress.quizAnswers);
  const knowTotal = quizEntries.filter((q) => q.cognitiveType === 'knowledge').length;
  const knowRight = quizEntries.filter((q) => q.cognitiveType === 'knowledge' && q.correct).length;
  const undTotal = quizEntries.filter((q) => q.cognitiveType === 'understanding').length;
  const undRight = quizEntries.filter((q) => q.cognitiveType === 'understanding' && q.correct).length;

  return (
    <div className="max-w-5xl mx-auto space-y-6 pb-16">
      {/* Hero Header */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#121721] p-6 sm:p-7 space-y-5">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1.5 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full text-xs font-medium bg-indigo-500/10 text-indigo-600 dark:text-indigo-300 border border-indigo-500/20">
              Hessen Q3 · Physik Leistungskurs · KCGO 2024
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
              Wellen & Wellenoptik – Dein Klausur-Cockpit
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Aufgebaut direkt auf deinen 47 Unterrichtsdateien (Tafelbilder 10.11.–04.12.2026, LEIFI-Aufgaben & Hessen-Abi 2011 B2).
            </p>
          </div>
          <div className="flex items-center gap-3 rounded-2xl bg-slate-50 dark:bg-[#0d1118] border border-slate-200 dark:border-slate-800 px-5 py-3.5">
            <div>
              <div className="text-xs text-slate-500">Gesamtfortschritt</div>
              <div className="text-2xl font-bold font-mono text-indigo-600 dark:text-indigo-400">
                {overallPercent}%
              </div>
            </div>
            <div className="text-xs text-slate-500 border-l border-slate-200 dark:border-slate-800 pl-3 space-y-0.5">
              <div>
                <strong className="text-slate-800 dark:text-slate-200">{masteredCount}/{CHAPTERS.length}</strong> Kapitel
              </div>
              <div>
                <strong className="text-slate-800 dark:text-slate-200">{solvedExercises}/{totalExercises}</strong> Übungen
              </div>
            </div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-full h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
          <div
            className="h-full bg-indigo-600 rounded-full transition-all duration-500"
            style={{ width: `${overallPercent}%` }}
          />
        </div>

        {/* Smart Recommendation Banner */}
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl bg-indigo-500/10 border border-indigo-500/25 p-4">
          <div className="flex items-start gap-3">
            <Sparkles className="w-5 h-5 text-indigo-500 shrink-0 mt-0.5" />
            <div className="text-sm">
              <div className="font-semibold text-slate-900 dark:text-white">
                Empfohlener nächster Schritt: Kapitel {recommendedChapter.number} – {recommendedChapter.shortTitle}
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">
                {(mistakeCountByChapter[recommendedChapter.id] ?? 0) >= 2
                  ? 'In diesem Kapitel traten zuletzt mehrere Fehler auf – gezielte Wiederholung lohnt sich jetzt am meisten.'
                  : recommendedChapter.relevanceNote}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onSelectChapter(recommendedChapter.id)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold transition-colors shrink-0"
          >
            Jetzt starten
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Quick Action Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <button
          type="button"
          onClick={() => onNavigate('originals')}
          className="text-left rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#121721] hover:border-indigo-500/50 p-5 transition-all group"
        >
          <div className="flex items-center justify-between mb-3">
            <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-500">
              <FileText className="w-5 h-5" />
            </div>
            <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-indigo-500 transition-colors" />
          </div>
          <div className="font-semibold text-slate-900 dark:text-white">Originalaufgaben</div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            {ORIGINAL_TASKS.length} originale Aufgabenpakete inkl. Hessen-Abi 2011 B2 & Direktansicht der Scans.
          </p>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('videos')}
          className="text-left rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#121721] hover:border-indigo-500/50 p-5 transition-all group"
        >
          <div className="flex items-center justify-between mb-3">
            <div className="p-2 rounded-xl bg-rose-500/10 text-rose-500">
              <Youtube className="w-5 h-5" />
            </div>
            <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-indigo-500 transition-colors" />
          </div>
          <div className="font-semibold text-slate-900 dark:text-white">Video-Bibliothek</div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            {VIDEO_LIBRARY.length} geprüfte Erklärvideos (YouTube & Studyflix) mit Lernpfad pro Kapitel.
          </p>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('coach')}
          className="text-left rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#121721] hover:border-indigo-500/50 p-5 transition-all group"
        >
          <div className="flex items-center justify-between mb-3">
            <div className="p-2 rounded-xl bg-indigo-500/10 text-indigo-500">
              <Brain className="w-5 h-5" />
            </div>
            <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-indigo-500 transition-colors" />
          </div>
          <div className="font-semibold text-slate-900 dark:text-white">Intelligenter Lerncoach</div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Karteikarten, Diagnose-Quiz (Wissen vs. Verständnis:{' '}
            {knowTotal > 0 ? `${Math.round((knowRight / knowTotal) * 100)}%` : '–'} /{' '}
            {undTotal > 0 ? `${Math.round((undRight / undTotal) * 100)}%` : '–'}) & Fehlerlog.
          </p>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('exam')}
          className="text-left rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#121721] hover:border-indigo-500/50 p-5 transition-all group"
        >
          <div className="flex items-center justify-between mb-3">
            <div className="p-2 rounded-xl bg-rose-500/10 text-rose-500">
              <ClipboardCheck className="w-5 h-5" />
            </div>
            <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-indigo-500 transition-colors" />
          </div>
          <div className="font-semibold text-slate-900 dark:text-white">LK-Klausurtrainer</div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            3 vollständige Probeklausuren mit 90-Minuten-Timer, Erwartungshorizont & Notenpunkten (0–15).
          </p>
        </button>
      </div>

      {/* Chapter Overview Grid */}
      <div className="space-y-3">
        <div className="flex items-center justify-between px-1">
          <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-indigo-500" />
            Alle 6 Lernkapitel
          </h2>
          <button
            type="button"
            onClick={() =>
              onOpenFile({
                label: 'IQB/KMK Formelsammlung (Stand 14.02.2024)',
                path: 'Mathematisch-naturwissenschaftliche_Formelsammlung.pdf',
              })
            }
            className="text-xs font-medium text-indigo-600 dark:text-indigo-400 hover:underline"
          >
            IQB-Formelsammlung öffnen →
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {CHAPTERS.map((ch) => {
            const st = progress.chapterStatus[ch.id] ?? 'not_started';
            const doneEx = ch.exercises.filter(
              (ex) => (progress.completedExercises[ex.id]?.score ?? 0) >= ex.maxPoints
            ).length;
            return (
              <button
                key={ch.id}
                type="button"
                onClick={() => onSelectChapter(ch.id)}
                className="text-left rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#121721] hover:border-indigo-500/50 p-5 space-y-3 transition-all"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 text-xs font-mono font-bold rounded-md bg-slate-100 dark:bg-slate-800 text-indigo-600 dark:text-indigo-400">
                      {ch.number}
                    </span>
                    <span
                      className={`px-2 py-0.5 text-[11px] font-medium rounded-full ${
                        ch.relevance === 'sehr_hoch'
                          ? 'bg-rose-500/10 text-rose-600 dark:text-rose-300'
                          : ch.relevance === 'hoch'
                          ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-300'
                          : 'bg-amber-500/10 text-amber-700 dark:text-amber-300'
                      }`}
                    >
                      {ch.relevance === 'sehr_hoch'
                        ? 'Hauptschwerpunkt'
                        : ch.relevance === 'hoch'
                        ? 'Klausurrelevant'
                        : 'Status klären'}
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs text-slate-500">
                    {st === 'mastered' ? (
                      <>
                        <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                        <span className="text-emerald-600 dark:text-emerald-400 font-medium">Beherrscht</span>
                      </>
                    ) : st === 'in_progress' ? (
                      <span className="text-indigo-500 font-medium">In Arbeit</span>
                    ) : (
                      <span>Offen</span>
                    )}
                  </span>
                </div>

                <div>
                  <h3 className="font-semibold text-slate-900 dark:text-white">{ch.shortTitle}</h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 line-clamp-2">
                    {ch.subtitle}
                  </p>
                </div>

                <div className="flex items-center justify-between text-xs text-slate-500 pt-2 border-t border-slate-100 dark:border-slate-800">
                  <span>{doneEx}/{ch.exercises.length} Übungen gelöst</span>
                  <span>~{ch.estimatedMinutes} min</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Reminder from Phase 1 */}
      <div className="rounded-2xl border border-amber-500/30 bg-amber-500/5 p-5 flex items-start gap-3">
        <AlertTriangle className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
        <div className="text-xs space-y-1 text-slate-700 dark:text-slate-300">
          <div className="font-semibold text-amber-700 dark:text-amber-300">
            Wichtige Klärungspunkte mit deiner Lehrkraft (aus Phase 1)
          </div>
          <p>
            Kläre kurz vor der Klausur: 1) Kommen <strong>Hertzscher Dipol & Polarisation</strong> (Kapitel 06) oder <strong>Einzelspalt / stehende Wellen</strong> in dieser Klausur vor? 2) Ist die <strong>IQB-Formelsammlung</strong> zugelassen? (Hinweis: Δs-Bedingungen, tan α = A/E und dünne Schichten stehen dort nicht explizit!)
          </p>
        </div>
      </div>
    </div>
  );
};
