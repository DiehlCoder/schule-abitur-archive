import React, { useState } from 'react';
import {
  Brain,
  RotateCw,
  CheckCircle2,
  XCircle,
  Layers,
  HelpCircle,
  AlertOctagon,
  Trash2,
  ArrowRight,
} from 'lucide-react';
import { FLASHCARDS, COACH_QUIZ } from '../data/coachData';
import { CHAPTERS } from '../data/chapters';
import { MathText } from './MathText';
import { SourceBadge } from './SourceBadge';
import { useProgress } from '../context/ProgressContext';

interface CoachViewProps {
  onSelectChapter: (chapterId: string) => void;
  onOpenFile: (file: { label: string; path: string }) => void;
}

export const CoachView: React.FC<CoachViewProps> = ({ onSelectChapter, onOpenFile }) => {
  const { progress, setFlashcardState, recordQuizAnswer, clearMistakes } = useProgress();
  const [tab, setTab] = useState<'flashcards' | 'quiz' | 'analytics'>('flashcards');

  // Flashcards state
  const [onlyReview, setOnlyReview] = useState(false);
  const [cardIdx, setCardIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const visibleCards = onlyReview
    ? FLASHCARDS.filter((c) => progress.flashcardBox[c.id] !== 'known')
    : FLASHCARDS;
  const activeCard = visibleCards[cardIdx % Math.max(1, visibleCards.length)];

  // Quiz state
  const [onlyWrongQuiz, setOnlyWrongQuiz] = useState(false);
  const [quizIdx, setQuizIdx] = useState(0);
  const [pickedOpt, setPickedOpt] = useState<number | null>(null);
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  const visibleQuiz = onlyWrongQuiz
    ? COACH_QUIZ.filter((q) => progress.quizAnswers[q.id]?.correct === false)
    : COACH_QUIZ;
  const activeQuiz = visibleQuiz[quizIdx % Math.max(1, visibleQuiz.length)];

  // Analytics: Knowledge vs Understanding
  const quizVals = Object.values(progress.quizAnswers);
  const knowTotal = quizVals.filter((q) => q.cognitiveType === 'knowledge').length;
  const knowRight = quizVals.filter((q) => q.cognitiveType === 'knowledge' && q.correct).length;
  const undTotal = quizVals.filter((q) => q.cognitiveType === 'understanding').length;
  const undRight = quizVals.filter((q) => q.cognitiveType === 'understanding' && q.correct).length;

  const knowPct = knowTotal > 0 ? Math.round((knowRight / knowTotal) * 100) : 0;
  const undPct = undTotal > 0 ? Math.round((undRight / undTotal) * 100) : 0;

  // Group mistakes by errorTag
  const mistakeCounts: Record<string, { count: number; chapterId: string }> = {};
  for (const m of progress.mistakes) {
    if (!mistakeCounts[m.errorTag]) {
      mistakeCounts[m.errorTag] = { count: 0, chapterId: m.chapterId };
    }
    mistakeCounts[m.errorTag].count += 1;
  }
  const topMistakes = Object.entries(mistakeCounts).sort((a, b) => b[1].count - a[1].count);

  const handleQuizSubmit = () => {
    if (pickedOpt === null || !activeQuiz) return;
    setQuizSubmitted(true);
    recordQuizAnswer(
      activeQuiz.id,
      activeQuiz.chapterId,
      pickedOpt === activeQuiz.correctIndex,
      activeQuiz.cognitiveType,
      activeQuiz.errorTag,
      activeQuiz.question.slice(0, 60)
    );
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6 pb-16">
      {/* Header */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#121721] p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600 dark:text-indigo-400">
              <Brain className="w-4 h-4" /> Intelligenter Lerncoach
            </div>
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white mt-1">
              Karteikarten, Verständnis-Quiz & Fehleranalyse
            </h1>
          </div>

          <div className="inline-flex rounded-xl border border-slate-200 dark:border-slate-700 p-1 bg-slate-100 dark:bg-slate-900 text-xs">
            <button
              type="button"
              onClick={() => setTab('flashcards')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-medium transition-colors ${
                tab === 'flashcards' ? 'bg-indigo-600 text-white' : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              <Layers className="w-3.5 h-3.5" /> Karteikarten
            </button>
            <button
              type="button"
              onClick={() => setTab('quiz')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-medium transition-colors ${
                tab === 'quiz' ? 'bg-indigo-600 text-white' : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              <HelpCircle className="w-3.5 h-3.5" /> Diagnose-Quiz
            </button>
            <button
              type="button"
              onClick={() => setTab('analytics')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-medium transition-colors ${
                tab === 'analytics' ? 'bg-indigo-600 text-white' : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              <AlertOctagon className="w-3.5 h-3.5" /> Auswertung ({progress.mistakes.length})
            </button>
          </div>
        </div>

        {/* Knowledge vs Understanding Meter */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-slate-200 dark:border-slate-800">
          <div className="rounded-xl bg-slate-50 dark:bg-[#0d1118] border border-slate-200 dark:border-slate-800 p-3.5 space-y-1.5">
            <div className="flex justify-between text-xs">
              <span className="font-semibold text-slate-700 dark:text-slate-200">
                Auswendig gelerntes Wissen (Fakten & Formeln)
              </span>
              <span className="font-mono font-bold text-sky-500">
                {knowTotal > 0 ? `${knowPct}% (${knowRight}/${knowTotal})` : 'Noch kein Test'}
              </span>
            </div>
            <div className="h-1.5 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
              <div className="h-full bg-sky-500 transition-all" style={{ width: `${knowPct}%` }} />
            </div>
          </div>
          <div className="rounded-xl bg-slate-50 dark:bg-[#0d1118] border border-slate-200 dark:border-slate-800 p-3.5 space-y-1.5">
            <div className="flex justify-between text-xs">
              <span className="font-semibold text-slate-700 dark:text-slate-200">
                Echtes Verständnis (Transfer & Begründung)
              </span>
              <span className="font-mono font-bold text-indigo-500">
                {undTotal > 0 ? `${undPct}% (${undRight}/${undTotal})` : 'Noch kein Test'}
              </span>
            </div>
            <div className="h-1.5 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
              <div className="h-full bg-indigo-500 transition-all" style={{ width: `${undPct}%` }} />
            </div>
          </div>
        </div>
      </div>

      {/* TAB 1: FLASHCARDS */}
      {tab === 'flashcards' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 px-1">
            <label className="inline-flex items-center gap-2 text-xs font-medium cursor-pointer">
              <input
                type="checkbox"
                checked={onlyReview}
                onChange={(e) => {
                  setOnlyReview(e.target.checked);
                  setCardIdx(0);
                  setFlipped(false);
                }}
              />
              Nur noch nicht beherrschte Karten anzeigen
            </label>
            <span className="text-xs font-mono text-slate-500">
              Beherrscht: {FLASHCARDS.filter((c) => progress.flashcardBox[c.id] === 'known').length} /{' '}
              {FLASHCARDS.length}
            </span>
          </div>

          {activeCard ? (
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#121721] p-6 sm:p-8 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-xs">
                  <span className="font-mono text-slate-500">
                    Karte {(cardIdx % visibleCards.length) + 1} / {visibleCards.length}
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-indigo-500/10 text-indigo-600 dark:text-indigo-300 font-medium">
                    {activeCard.cognitiveType === 'understanding' ? 'Verständnis' : 'Basiswissen'}
                  </span>
                </div>
                <SourceBadge source={activeCard.source} onOpenFile={onOpenFile} />
              </div>

              <div
                onClick={() => setFlipped((f) => !f)}
                className="min-h-[190px] rounded-xl border border-dashed border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-[#0d1118] p-6 flex flex-col items-center justify-center text-center cursor-pointer hover:border-indigo-500/60 transition-colors"
              >
                <div className="text-[11px] uppercase tracking-wider text-slate-400 mb-3">
                  {flipped ? 'Antwort' : 'Frage (Klicken zum Umdrehen)'}
                </div>
                <div className="text-base sm:text-lg text-slate-900 dark:text-slate-100 max-w-2xl leading-relaxed">
                  <MathText text={flipped ? activeCard.back : activeCard.front} />
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setFlipped((f) => !f)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-medium hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  <RotateCw className="w-3.5 h-3.5" /> Umdrehen
                </button>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setFlashcardState(activeCard.id, 'review');
                      setFlipped(false);
                      setCardIdx((i) => i + 1);
                    }}
                    className="px-4 py-2 rounded-xl bg-amber-500/15 hover:bg-amber-500/25 text-amber-700 dark:text-amber-300 text-xs font-semibold"
                  >
                    Nochmal wiederholen
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setFlashcardState(activeCard.id, 'known');
                      setFlipped(false);
                      setCardIdx((i) => i + 1);
                    }}
                    className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold"
                  >
                    Sicher gewusst ✓
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-8 text-center space-y-2">
              <CheckCircle2 className="w-8 h-8 text-emerald-500 mx-auto" />
              <div className="font-bold text-slate-900 dark:text-white">Alle Karteikarten beherrscht!</div>
              <button
                type="button"
                onClick={() => setOnlyReview(false)}
                className="text-xs text-indigo-600 dark:text-indigo-400 underline"
              >
                Alle Karten wieder anzeigen
              </button>
            </div>
          )}
        </div>
      )}

      {/* TAB 2: DIAGNOSTIC QUIZ */}
      {tab === 'quiz' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 px-1">
            <label className="inline-flex items-center gap-2 text-xs font-medium cursor-pointer">
              <input
                type="checkbox"
                checked={onlyWrongQuiz}
                onChange={(e) => {
                  setOnlyWrongQuiz(e.target.checked);
                  setQuizIdx(0);
                  setPickedOpt(null);
                  setQuizSubmitted(false);
                }}
              />
              Nur falsch beantwortete Fragen wiederholen
            </label>
            <span className="text-xs font-mono text-slate-500">
              Fragenpool: {visibleQuiz.length}
            </span>
          </div>

          {activeQuiz ? (
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#121721] p-6 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-xs">
                  <span className="font-mono text-slate-500">
                    Frage {(quizIdx % visibleQuiz.length) + 1} / {visibleQuiz.length}
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-indigo-500/10 text-indigo-600 dark:text-indigo-300 font-medium">
                    {activeQuiz.cognitiveType === 'understanding' ? 'Verständnis-Check' : 'Wissens-Check'}
                  </span>
                </div>
                <SourceBadge source={activeQuiz.source} onOpenFile={onOpenFile} />
              </div>

              <h3 className="text-base font-semibold text-slate-900 dark:text-white">
                <MathText text={activeQuiz.question} />
              </h3>

              <div className="space-y-2">
                {activeQuiz.options.map((opt, idx) => {
                  const isCorrect = idx === activeQuiz.correctIndex;
                  const isPicked = idx === pickedOpt;
                  let cls =
                    'border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700';
                  if (quizSubmitted) {
                    if (isCorrect) cls = 'border-emerald-500 bg-emerald-500/10';
                    else if (isPicked) cls = 'border-rose-500 bg-rose-500/10';
                  } else if (isPicked) {
                    cls = 'border-indigo-500 bg-indigo-500/10';
                  }
                  return (
                    <button
                      key={idx}
                      type="button"
                      disabled={quizSubmitted}
                      onClick={() => setPickedOpt(idx)}
                      className={`w-full text-left px-4 py-3 rounded-xl border text-sm transition-all ${cls}`}
                    >
                      <span className="font-mono font-semibold mr-2 text-indigo-500">
                        {String.fromCharCode(65 + idx)})
                      </span>
                      <MathText text={opt} />
                    </button>
                  );
                })}
              </div>

              {quizSubmitted && (
                <div
                  className={`rounded-xl p-4 border text-sm space-y-1 ${
                    pickedOpt === activeQuiz.correctIndex
                      ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-800 dark:text-emerald-200'
                      : 'bg-rose-500/10 border-rose-500/30 text-rose-800 dark:text-rose-200'
                  }`}
                >
                  <div className="font-semibold flex items-center gap-1.5">
                    {pickedOpt === activeQuiz.correctIndex ? (
                      <>
                        <CheckCircle2 className="w-4 h-4" /> Richtig!
                      </>
                    ) : (
                      <>
                        <XCircle className="w-4 h-4" /> Leider falsch – im Fehlerlog gespeichert.
                      </>
                    )}
                  </div>
                  <p className="text-xs opacity-90">
                    <MathText text={activeQuiz.explanation} />
                  </p>
                </div>
              )}

              <div className="flex justify-end gap-2">
                {!quizSubmitted ? (
                  <button
                    type="button"
                    disabled={pickedOpt === null}
                    onClick={handleQuizSubmit}
                    className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 text-white text-xs font-semibold"
                  >
                    Antwort prüfen
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      setQuizIdx((i) => i + 1);
                      setPickedOpt(null);
                      setQuizSubmitted(false);
                    }}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold"
                  >
                    Nächste Frage <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>
          ) : (
            <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-8 text-center space-y-2">
              <CheckCircle2 className="w-8 h-8 text-emerald-500 mx-auto" />
              <div className="font-bold text-slate-900 dark:text-white">
                Keine offenen Fehler im Quiz!
              </div>
              <button
                type="button"
                onClick={() => setOnlyWrongQuiz(false)}
                className="text-xs text-indigo-600 dark:text-indigo-400 underline"
              >
                Alle Quizfragen anzeigen
              </button>
            </div>
          )}
        </div>
      )}

      {/* TAB 3: ANALYTICS & MISTAKES */}
      {tab === 'analytics' && (
        <div className="space-y-4">
          {knowTotal > 0 && undTotal > 0 && knowPct - undPct >= 20 && (
            <div className="rounded-2xl border border-amber-500/30 bg-amber-500/10 p-4 text-sm text-amber-900 dark:text-amber-200">
              <strong>Coach-Diagnose:</strong> Dein Fakten-/Formelwissen ({knowPct}%) ist deutlich stärker als dein Transfer-Verständnis ({undPct}%). Fokussiere dich auf die „Warum?“-Erklärungen in Abschnitt C & die interaktiven Simulationen!
            </div>
          )}

          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#121721] p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                Deine häufigsten Fehlerquellen
              </h3>
              {progress.mistakes.length > 0 && (
                <button
                  type="button"
                  onClick={clearMistakes}
                  className="inline-flex items-center gap-1 text-xs text-slate-500 hover:text-rose-500"
                >
                  <Trash2 className="w-3.5 h-3.5" /> Fehlerlog leeren
                </button>
              )}
            </div>

            {topMistakes.length === 0 ? (
              <p className="text-sm text-slate-500">
                Bisher wurden keine Fehler protokolliert. Bearbeite Übungen oder das Diagnose-Quiz, damit der Lerncoach gezielte Schwachstellen erkennen kann.
              </p>
            ) : (
              <div className="space-y-2.5">
                {topMistakes.map(([tag, info]) => {
                  const ch = CHAPTERS.find((c) => c.id === info.chapterId);
                  return (
                    <div
                      key={tag}
                      className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-slate-50 dark:bg-[#0d1118] border border-slate-200 dark:border-slate-800 p-3.5"
                    >
                      <div>
                        <div className="text-sm font-semibold text-slate-900 dark:text-white">
                          {tag}
                        </div>
                        <div className="text-xs text-slate-500">
                          {info.count}× aufgetreten · Kapitel {ch?.number}: {ch?.shortTitle}
                        </div>
                      </div>
                      {ch && (
                        <button
                          type="button"
                          onClick={() => onSelectChapter(ch.id)}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-indigo-500/10 text-indigo-600 dark:text-indigo-300 text-xs font-semibold hover:bg-indigo-500/20"
                        >
                          Kapitel wiederholen <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
