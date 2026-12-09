import React, { useState } from 'react';
import { CheckCircle2, XCircle, Lightbulb, Eye, ChevronDown, ChevronUp } from 'lucide-react';
import type { ExerciseItem } from '../types/learning';
import { MathText, Formula } from './MathText';
import { SourceBadge } from './SourceBadge';
import { useProgress } from '../context/ProgressContext';

interface ExerciseCardProps {
  exercise: ExerciseItem;
  onOpenFile: (file: { label: string; path: string }) => void;
}

const difficultyMeta: Record<1 | 2 | 3, { label: string; classes: string }> = {
  1: { label: 'Stufe 1 · Grundlagen', classes: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-300 border-emerald-500/25' },
  2: { label: 'Stufe 2 · Anwendung & Transfer', classes: 'bg-sky-500/10 text-sky-600 dark:text-sky-300 border-sky-500/25' },
  3: { label: 'Stufe 3 · LK-Anspruch', classes: 'bg-purple-500/10 text-purple-600 dark:text-purple-300 border-purple-500/25' },
};

export const ExerciseCard: React.FC<ExerciseCardProps> = ({ exercise, onOpenFile }) => {
  const { progress, recordExerciseResult } = useProgress();
  const [numericInput, setNumericInput] = useState('');
  const [selectedChoice, setSelectedChoice] = useState<number | null>(null);
  const [revealedHints, setRevealedHints] = useState(0);
  const [showSolution, setShowSolution] = useState(false);
  const [feedback, setFeedback] = useState<{ correct: boolean; message: string } | null>(null);

  const saved = progress.completedExercises[exercise.id];
  const diff = difficultyMeta[exercise.difficulty];

  const handleCheckNumeric = () => {
    const parsed = parseFloat(numericInput.replace(',', '.').trim());
    if (Number.isNaN(parsed) || exercise.expectedValue === undefined) {
      setFeedback({ correct: false, message: 'Bitte gib eine gültige Zahl ein (Komma oder Punkt).' });
      return;
    }
    const expected = exercise.expectedValue;
    const tol = exercise.tolerancePercent ?? 2;
    const isCorrect =
      expected === 0
        ? Math.abs(parsed) <= 0.05
        : Math.abs(parsed - expected) <= Math.abs(expected) * (tol / 100) + 0.02;

    if (isCorrect) {
      setFeedback({
        correct: true,
        message: `Richtig! (${exercise.maxPoints}/${exercise.maxPoints} BE) – Super gerechnet.`,
      });
      recordExerciseResult(
        exercise.id,
        exercise.chapterId,
        exercise.maxPoints,
        exercise.maxPoints
      );
      setShowSolution(true);
    } else {
      setFeedback({
        correct: false,
        message: `Noch nicht ganz (deine Eingabe: ${parsed}${exercise.unit ? ' ' + exercise.unit : ''}). Nutze einen Tipp oder prüfe Einheiten/Taschenrechner-Modus!`,
      });
      recordExerciseResult(
        exercise.id,
        exercise.chapterId,
        0,
        exercise.maxPoints,
        exercise.errorTag,
        exercise.title
      );
    }
  };

  const handleCheckChoice = () => {
    if (selectedChoice === null || exercise.correctOptionIndex === undefined) return;
    const isCorrect = selectedChoice === exercise.correctOptionIndex;
    if (isCorrect) {
      setFeedback({
        correct: true,
        message: `Richtig! (${exercise.maxPoints}/${exercise.maxPoints} BE)`,
      });
      recordExerciseResult(
        exercise.id,
        exercise.chapterId,
        exercise.maxPoints,
        exercise.maxPoints
      );
      setShowSolution(true);
    } else {
      setFeedback({
        correct: false,
        message: 'Leider nicht richtig. Lies den Tipp oder schau dir die Begründung an!',
      });
      recordExerciseResult(
        exercise.id,
        exercise.chapterId,
        0,
        exercise.maxPoints,
        exercise.errorTag,
        exercise.title
      );
    }
  };

  return (
    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#121721] p-5 space-y-4">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <span className={`px-2.5 py-0.5 text-xs font-medium rounded-full border ${diff.classes}`}>
              {diff.label}
            </span>
            <span className="px-2 py-0.5 text-xs font-mono rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
              {exercise.maxPoints} BE
            </span>
            <span className="px-2 py-0.5 text-xs rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400">
              {exercise.cognitiveType === 'understanding' ? 'Verständnis / Transfer' : 'Basiswissen'}
            </span>
            {saved && saved.score >= exercise.maxPoints && (
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                <CheckCircle2 className="w-3.5 h-3.5" /> Gelöst
              </span>
            )}
          </div>
          <h4 className="text-base font-semibold text-slate-900 dark:text-slate-100">
            {exercise.title}
          </h4>
        </div>
        <SourceBadge source={exercise.source} onOpenFile={onOpenFile} />
      </div>

      {/* Prompt */}
      <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
        <MathText text={exercise.prompt} />
      </p>

      {/* Given / Sought */}
      {(exercise.given || exercise.sought) && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 rounded-xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200/70 dark:border-slate-800 p-3 text-xs">
          {exercise.given && (
            <div>
              <div className="font-semibold text-slate-500 uppercase tracking-wider text-[10px] mb-1">
                Gegeben
              </div>
              <div className="flex flex-wrap gap-x-3 gap-y-1">
                {exercise.given.map((g, i) => (
                  <Formula key={i} tex={g} />
                ))}
              </div>
            </div>
          )}
          {exercise.sought && (
            <div>
              <div className="font-semibold text-slate-500 uppercase tracking-wider text-[10px] mb-1">
                Gesucht
              </div>
              <div className="flex flex-wrap gap-x-3 gap-y-1">
                {exercise.sought.map((s, i) => (
                  <Formula key={i} tex={s} />
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Interactive Input */}
      {exercise.kind === 'numeric' && (
        <div className="flex flex-wrap items-center gap-2.5">
          <div className="relative flex items-center">
            <input
              type="text"
              inputMode="decimal"
              value={numericInput}
              onChange={(e) => setNumericInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleCheckNumeric()}
              placeholder="Ergebnis eingeben…"
              className="w-48 px-3.5 py-2 text-sm rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0b0e14] text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500 font-mono"
            />
            {exercise.unit && (
              <span className="ml-2 text-sm font-mono text-slate-500 dark:text-slate-400">
                {exercise.unit}
              </span>
            )}
          </div>
          <button
            type="button"
            onClick={handleCheckNumeric}
            className="px-4 py-2 rounded-xl text-sm font-medium bg-indigo-600 hover:bg-indigo-500 text-white transition-colors"
          >
            Prüfen
          </button>
        </div>
      )}

      {exercise.kind === 'choice' && exercise.options && (
        <div className="space-y-2">
          {exercise.options.map((opt, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setSelectedChoice(idx)}
              className={`w-full text-left px-4 py-3 rounded-xl border text-sm transition-all ${
                selectedChoice === idx
                  ? 'border-indigo-500 bg-indigo-500/10 text-slate-900 dark:text-slate-100'
                  : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 text-slate-700 dark:text-slate-300'
              }`}
            >
              <span className="font-mono font-semibold mr-2 text-indigo-500">
                {String.fromCharCode(65 + idx)})
              </span>
              <MathText text={opt} />
            </button>
          ))}
          <button
            type="button"
            disabled={selectedChoice === null}
            onClick={handleCheckChoice}
            className="mt-1 px-4 py-2 rounded-xl text-sm font-medium bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 text-white transition-colors"
          >
            Antwort prüfen
          </button>
        </div>
      )}

      {/* Feedback Banner */}
      {feedback && (
        <div
          className={`flex items-start gap-2.5 rounded-xl p-3 text-sm border ${
            feedback.correct
              ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-700 dark:text-emerald-300'
              : 'bg-rose-500/10 border-rose-500/30 text-rose-700 dark:text-rose-300'
          }`}
        >
          {feedback.correct ? (
            <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0" />
          ) : (
            <XCircle className="w-4 h-4 mt-0.5 shrink-0" />
          )}
          <span>{feedback.message}</span>
        </div>
      )}

      {/* Action buttons: Hints & Solution */}
      <div className="flex flex-wrap items-center gap-2 pt-1">
        {exercise.hints.length > 0 && revealedHints < exercise.hints.length && (
          <button
            type="button"
            onClick={() => setRevealedHints((h) => h + 1)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-300 hover:bg-amber-500/20 transition-colors"
          >
            <Lightbulb className="w-3.5 h-3.5" />
            Hilfestellung {revealedHints + 1}/{exercise.hints.length} anzeigen
          </button>
        )}
        <button
          type="button"
          onClick={() => setShowSolution((s) => !s)}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
        >
          <Eye className="w-3.5 h-3.5" />
          {showSolution ? 'Lösungsweg ausblenden' : 'Vollständigen Lösungsweg anzeigen'}
          {showSolution ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
        </button>
      </div>

      {/* Hints list */}
      {revealedHints > 0 && (
        <div className="space-y-1.5 rounded-xl bg-amber-500/5 border border-amber-500/20 p-3 text-xs text-slate-700 dark:text-slate-200">
          {exercise.hints.slice(0, revealedHints).map((hint, idx) => (
            <div key={idx} className="flex gap-2">
              <span className="font-semibold text-amber-600 dark:text-amber-400 shrink-0">
                Tipp {idx + 1}:
              </span>
              <MathText text={hint} />
            </div>
          ))}
        </div>
      )}

      {/* Full Solution */}
      {showSolution && (
        <div className="rounded-xl bg-slate-50 dark:bg-[#0d1118] border border-slate-200 dark:border-slate-800 p-4 space-y-3 text-sm">
          <div className="font-semibold text-slate-900 dark:text-slate-100 text-xs uppercase tracking-wider">
            Vollständiger Lösungsweg
          </div>
          <ol className="list-decimal list-inside space-y-1.5 text-slate-700 dark:text-slate-200">
            {exercise.solutionSteps.map((step, i) => (
              <li key={i}>
                <MathText text={step} />
              </li>
            ))}
          </ol>
          <div className="pt-2 border-t border-slate-200 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-300">
            <strong className="text-emerald-600 dark:text-emerald-400">Warum ist das richtig? </strong>
            <MathText text={exercise.explanationWhy} />
          </div>
        </div>
      )}
    </div>
  );
};
