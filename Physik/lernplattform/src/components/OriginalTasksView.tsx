import React, { useState } from 'react';
import { FileText, Image as ImageIcon, CheckCircle2, AlertCircle, Eye, ChevronDown, ChevronUp } from 'lucide-react';
import { ORIGINAL_TASKS } from '../data/originalTasks';
import { MathText } from './MathText';

interface OriginalTasksViewProps {
  onOpenFile: (file: { label: string; path: string }) => void;
  onSelectChapter: (chapterId: string) => void;
}

export const OriginalTasksView: React.FC<OriginalTasksViewProps> = ({
  onOpenFile,
  onSelectChapter,
}) => {
  const [filter, setFilter] = useState<'all' | 'komplett' | 'teilweise' | 'ohne_loesung'>('all');
  const [openSolutions, setOpenSolutions] = useState<Record<string, boolean>>({});

  const filtered = ORIGINAL_TASKS.filter((t) => (filter === 'all' ? true : t.status === filter));

  return (
    <div className="max-w-5xl mx-auto space-y-6 pb-16">
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#121721] p-6 space-y-4">
        <div>
          <span className="px-2.5 py-0.5 text-xs font-semibold rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-300 border border-emerald-500/25">
            Originalmaterialien aus deinem Unterricht
          </span>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white mt-2">
            Originalaufgaben & Musterlösungen
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Alle gefundenen Aufgaben aus deinen Schulunterlagen mit unveränderten Zahlenwerten, direkten Links zu den Originalscans und verknüpften Lösungen.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {(
            [
              ['all', `Alle (${ORIGINAL_TASKS.length})`],
              ['komplett', 'Mit kompletter Lösung'],
              ['teilweise', 'Teilweise gelöst'],
              ['ohne_loesung', 'Ohne Originallösung'],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setFilter(id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                filter === id
                  ? 'bg-indigo-600 text-white'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        {filtered.map((task) => {
          const isSolOpen = Boolean(openSolutions[task.id]);
          return (
            <div
              key={task.id}
              className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#121721] p-6 space-y-4"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <button
                      type="button"
                      onClick={() => onSelectChapter(task.moduleId)}
                      className="font-semibold text-indigo-600 dark:text-indigo-400 hover:underline"
                    >
                      {task.moduleLabel}
                    </button>
                    <span className="text-slate-300 dark:text-slate-700">•</span>
                    <span className="px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                      {task.level}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full font-medium ${
                        task.status === 'komplett'
                          ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-300'
                          : task.status === 'teilweise'
                          ? 'bg-amber-500/10 text-amber-700 dark:text-amber-300'
                          : 'bg-rose-500/10 text-rose-600 dark:text-rose-300'
                      }`}
                    >
                      {task.status === 'komplett' ? (
                        <CheckCircle2 className="w-3 h-3" />
                      ) : (
                        <AlertCircle className="w-3 h-3" />
                      )}
                      {task.status === 'komplett'
                        ? 'Originallösung komplett'
                        : task.status === 'teilweise'
                        ? 'Teilweise im Unterricht gelöst'
                        : 'Keine Originallösung im Ordner'}
                    </span>
                  </div>
                  <h2 className="text-lg font-bold text-slate-900 dark:text-white">{task.title}</h2>
                  <p className="text-xs text-slate-500">{task.originLabel}</p>
                </div>
              </div>

              {/* Prompt blocks */}
              <div className="space-y-2.5 text-sm text-slate-700 dark:text-slate-200">
                {task.promptBlocks.map((b, i) => (
                  <div
                    key={i}
                    className="rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/70 dark:border-slate-800 p-3.5"
                  >
                    <div className="flex items-center justify-between gap-2 mb-1">
                      {b.label && (
                        <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400">
                          {b.label}
                        </span>
                      )}
                      {b.points && (
                        <span className="text-xs font-mono text-slate-500">{b.points}</span>
                      )}
                    </div>
                    <MathText text={b.text} />
                  </div>
                ))}
              </div>

              {task.notes && (
                <div className="rounded-xl bg-amber-500/10 border border-amber-500/25 p-3 text-xs text-amber-800 dark:text-amber-200">
                  <strong>Hinweis: </strong>
                  <MathText text={task.notes} />
                </div>
              )}

              {/* Original file links */}
              <div className="flex flex-wrap items-center gap-2 pt-1">
                {task.taskFiles.map((f, i) => (
                  <button
                    key={`t-${i}`}
                    type="button"
                    onClick={() => onOpenFile({ label: f.label, path: f.file })}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 border border-indigo-500/25 hover:bg-indigo-500/20 transition-colors"
                  >
                    {f.file.endsWith('.pdf') ? (
                      <FileText className="w-3.5 h-3.5" />
                    ) : (
                      <ImageIcon className="w-3.5 h-3.5" />
                    )}
                    Aufgabe: {f.label}
                  </button>
                ))}
                {task.solutionFiles.map((f, i) => (
                  <button
                    key={`s-${i}`}
                    type="button"
                    onClick={() => onOpenFile({ label: f.label, path: f.file })}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/25 hover:bg-emerald-500/20 transition-colors"
                  >
                    <ImageIcon className="w-3.5 h-3.5" />
                    Originallösung: {f.label}
                  </button>
                ))}
                {task.workedSolution && (
                  <button
                    type="button"
                    onClick={() =>
                      setOpenSolutions((prev) => ({ ...prev, [task.id]: !prev[task.id] }))
                    }
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors ml-auto"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    {isSolOpen ? 'Lösungsübersicht schließen' : 'Lösungsübersicht anzeigen'}
                    {isSolOpen ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                  </button>
                )}
              </div>

              {isSolOpen && task.workedSolution && (
                <div className="rounded-xl bg-slate-50 dark:bg-[#0d1118] border border-slate-200 dark:border-slate-800 p-4 space-y-2 text-sm text-slate-700 dark:text-slate-200">
                  <div className="text-xs font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                    Zusammengefasster Lösungsweg
                  </div>
                  {task.workedSolution.map((line, i) => (
                    <p key={i}>
                      <MathText text={line} />
                    </p>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
