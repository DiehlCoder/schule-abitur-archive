import React, { useState } from 'react';
import { ArrowDown, ArrowUp, CheckCircle2, HelpCircle, RotateCcw, Sparkles, XCircle } from 'lucide-react';
import {
  CAUSE_EFFECT_ITEMS,
  CHRONOLOGY_CHALLENGES,
  DECISION_SCENARIOS,
  MC_QUESTIONS,
  TRUE_FALSE_QUESTIONS
} from '../data/quizzesAndCards';
import { Difficulty } from '../types';

type QuizMode = 'mc' | 'chrono' | 'cause' | 'tf' | 'decision';

interface QuizViewProps {
  onRecordScore: (mode: string, score: number, total: number, xpEarned: number) => void;
}

export const QuizView: React.FC<QuizViewProps> = ({ onRecordScore }) => {
  const [mode, setMode] = useState<QuizMode>('mc');
  const [diffFilter, setDiffFilter] = useState<Difficulty | 'Alle'>('Alle');

  // --- Multiple Choice state ---
  const filteredMc = MC_QUESTIONS.filter((q) => diffFilter === 'Alle' || q.difficulty === diffFilter);
  const [mcIndex, setMcIndex] = useState(0);
  const [mcSelected, setMcSelected] = useState<number | null>(null);
  const [mcScore, setMcScore] = useState(0);
  const [mcFinished, setMcFinished] = useState(false);

  // --- True/False state ---
  const filteredTf = TRUE_FALSE_QUESTIONS.filter((q) => diffFilter === 'Alle' || q.difficulty === diffFilter);
  const [tfIndex, setTfIndex] = useState(0);
  const [tfSelected, setTfSelected] = useState<boolean | null>(null);
  const [tfScore, setTfScore] = useState(0);
  const [tfFinished, setTfFinished] = useState(false);

  // --- Chronology state ---
  const [chronoChallengeIdx, setChronoChallengeIdx] = useState(0);
  const initChronoItems = (idx: number) =>
    [...CHRONOLOGY_CHALLENGES[idx].items].sort((a, b) => a.label.localeCompare(b.label));
  const [chronoOrder, setChronoOrder] = useState(() => initChronoItems(0));
  const [chronoChecked, setChronoChecked] = useState(false);

  // --- Cause & Effect state ---
  const [ceSelectedCause, setCeSelectedCause] = useState<string | null>(null);
  const [ceMatched, setCeMatched] = useState<string[]>([]);
  const [ceFeedback, setCeFeedback] = useState<string | null>(null);
  const shuffledEffects = [...CAUSE_EFFECT_ITEMS].sort((a, b) => a.effect.localeCompare(b.effect));

  // --- Decision Scenario state ---
  const [decIdx, setDecIdx] = useState(0);
  const [decChoiceId, setDecChoiceId] = useState<string | null>(null);

  const resetMc = () => {
    setMcIndex(0);
    setMcSelected(null);
    setMcScore(0);
    setMcFinished(false);
  };

  const resetTf = () => {
    setTfIndex(0);
    setTfSelected(null);
    setTfScore(0);
    setTfFinished(false);
  };

  const moveChrono = (index: number, dir: -1 | 1) => {
    if (chronoChecked) return;
    const next = [...chronoOrder];
    const target = index + dir;
    if (target < 0 || target >= next.length) return;
    [next[index], next[target]] = [next[target], next[index]];
    setChronoOrder(next);
  };

  const checkChrono = () => {
    setChronoChecked(true);
    const correctCount = chronoOrder.filter((item, idx) => item.order === idx + 1).length;
    onRecordScore('Chronologie-Quiz', correctCount, chronoOrder.length, correctCount * 10);
  };

  const handleMatchEffect = (effectItemId: string) => {
    if (!ceSelectedCause || ceMatched.includes(effectItemId)) return;
    if (ceSelectedCause === effectItemId) {
      const item = CAUSE_EFFECT_ITEMS.find((i) => i.id === effectItemId)!;
      const nextMatched = [...ceMatched, effectItemId];
      setCeMatched(nextMatched);
      setCeSelectedCause(null);
      setCeFeedback(`Richtig! ${item.explanation}`);
      if (nextMatched.length === CAUSE_EFFECT_ITEMS.length) {
        onRecordScore('Ursache & Folge', nextMatched.length, CAUSE_EFFECT_ITEMS.length, 40);
      }
    } else {
      setCeFeedback('Das passt noch nicht ganz – überlege, welche Folge direkt aus dieser Ursache entstand!');
    }
  };

  const currentMc = filteredMc[mcIndex];
  const currentTf = filteredTf[tfIndex];
  const currentDecision = DECISION_SCENARIOS[decIdx];

  return (
    <div className="space-y-6">
      <div>
        <span className="text-xs font-bold uppercase tracking-wider text-indigo-700">
          Spielerisch trainieren & XP sammeln
        </span>
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">Quiz & Challenges</h1>
        <p className="text-sm text-slate-600 mt-1">
          Fünf verschiedene Trainingsmodi mit direktem Erklärungs-Feedback statt nur „Richtig/Falsch“.
        </p>
      </div>

      {/* Mode Tabs */}
      <div className="flex flex-wrap gap-2">
        {[
          { id: 'mc', label: 'Multiple Choice' },
          { id: 'chrono', label: 'Chronologie-Quiz' },
          { id: 'cause', label: 'Ursache & Folge' },
          { id: 'tf', label: 'Richtig oder Falsch' },
          { id: 'decision', label: 'Historische Entscheidungen' }
        ].map((m) => (
          <button
            key={m.id}
            onClick={() => setMode(m.id as QuizMode)}
            className={`px-4 py-2 rounded-xl text-sm font-semibold border transition cursor-pointer ${
              mode === m.id
                ? 'bg-[#0f2544] text-white border-[#0f2544]'
                : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
            }`}
          >
            {m.label}
          </button>
        ))}
      </div>

      {/* Difficulty filter for MC & TF */}
      {(mode === 'mc' || mode === 'tf') && (
        <div className="flex items-center gap-2 text-xs">
          <span className="font-bold text-slate-500 uppercase">Schwierigkeit:</span>
          {(['Alle', 'Einfach', 'Mittel', 'Anspruchsvoll'] as const).map((d) => (
            <button
              key={d}
              onClick={() => {
                setDiffFilter(d);
                resetMc();
                resetTf();
              }}
              className={`px-3 py-1 rounded-full font-semibold border transition cursor-pointer ${
                diffFilter === d
                  ? 'bg-amber-400 text-slate-950 border-amber-500'
                  : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
              }`}
            >
              {d}
            </button>
          ))}
        </div>
      )}

      {/* MODE 1: MULTIPLE CHOICE */}
      {mode === 'mc' && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
          {mcFinished || !currentMc ? (
            <div className="text-center py-6 space-y-4">
              <Sparkles className="w-10 h-10 text-amber-500 mx-auto" />
              <h2 className="text-2xl font-bold text-slate-900">
                Quiz abgeschlossen: {mcScore} von {filteredMc.length} richtig!
              </h2>
              <p className="text-sm text-slate-600">
                Du hast <strong>+{mcScore * 15} XP</strong> gesammelt.
              </p>
              <button
                onClick={resetMc}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0f2544] text-white font-semibold text-sm cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                Nochmal spielen
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex items-center justify-between text-xs text-slate-500">
                <span>
                  Frage {mcIndex + 1} von {filteredMc.length} · Thema: <strong>{currentMc.topic}</strong>
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-slate-100 font-bold text-slate-700">
                  {currentMc.difficulty}
                </span>
              </div>
              <h2 className="text-lg font-bold text-slate-900">{currentMc.question}</h2>
              <div className="grid grid-cols-1 gap-2.5">
                {currentMc.options.map((opt, idx) => {
                  const isCorrect = idx === currentMc.correctIndex;
                  const isPicked = mcSelected === idx;
                  let cls = 'bg-slate-50 border-slate-200 hover:border-[#0f2544] text-slate-800';
                  if (mcSelected !== null) {
                    if (isCorrect) cls = 'bg-emerald-50 border-emerald-500 text-emerald-950 font-semibold';
                    else if (isPicked) cls = 'bg-rose-50 border-rose-500 text-rose-950';
                    else cls = 'bg-slate-50/50 border-slate-200 text-slate-400';
                  }
                  return (
                    <button
                      key={idx}
                      disabled={mcSelected !== null}
                      onClick={() => {
                        setMcSelected(idx);
                        if (isCorrect) setMcScore((s) => s + 1);
                      }}
                      className={`p-3.5 rounded-xl border text-left text-sm transition cursor-pointer ${cls}`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
              {mcSelected !== null && (
                <div className="p-4 rounded-xl bg-blue-50 border border-blue-200 text-sm text-slate-800 space-y-3">
                  <p>
                    <strong className={mcSelected === currentMc.correctIndex ? 'text-emerald-700' : 'text-rose-700'}>
                      {mcSelected === currentMc.correctIndex ? 'Richtig! ' : 'Erklärung: '}
                    </strong>
                    {currentMc.explanation}
                  </p>
                  <button
                    onClick={() => {
                      if (mcIndex + 1 < filteredMc.length) {
                        setMcIndex(mcIndex + 1);
                        setMcSelected(null);
                      } else {
                        const finalScore = mcScore;
                        setMcFinished(true);
                        onRecordScore('Multiple Choice', finalScore, filteredMc.length, finalScore * 15);
                      }
                    }}
                    className="px-4 py-2 rounded-lg bg-[#0f2544] text-white text-xs font-bold cursor-pointer"
                  >
                    {mcIndex + 1 < filteredMc.length ? 'Nächste Frage →' : 'Auswertung anzeigen'}
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* MODE 2: CHRONOLOGY */}
      {mode === 'chrono' && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-lg font-bold text-slate-900">
                {CHRONOLOGY_CHALLENGES[chronoChallengeIdx].title}
              </h2>
              <p className="text-xs text-slate-500">
                Bringe die Ereignisse mit den Pfeilen von oben (ältestes) nach unten (neuestes) in die richtige Reihenfolge!
              </p>
            </div>
            <div className="flex gap-2">
              {CHRONOLOGY_CHALLENGES.map((ch, idx) => (
                <button
                  key={ch.id}
                  onClick={() => {
                    setChronoChallengeIdx(idx);
                    setChronoOrder(initChronoItems(idx));
                    setChronoChecked(false);
                  }}
                  className={`px-3 py-1 rounded-lg text-xs font-semibold border cursor-pointer ${
                    chronoChallengeIdx === idx
                      ? 'bg-[#0f2544] text-white border-[#0f2544]'
                      : 'bg-slate-50 text-slate-700 border-slate-200'
                  }`}
                >
                  Runde {idx + 1}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            {chronoOrder.map((item, idx) => {
              const isRightPos = chronoChecked && item.order === idx + 1;
              return (
                <div
                  key={item.id}
                  className={`p-3.5 rounded-xl border flex items-center justify-between gap-3 ${
                    chronoChecked
                      ? isRightPos
                        ? 'bg-emerald-50 border-emerald-400'
                        : 'bg-rose-50 border-rose-400'
                      : 'bg-slate-50 border-slate-200'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="w-7 h-7 rounded-full bg-[#0f2544] text-white text-xs font-bold flex items-center justify-center">
                      {idx + 1}
                    </span>
                    <div>
                      <p className="font-semibold text-sm text-slate-900">{item.label}</p>
                      {chronoChecked && (
                        <p className="text-xs text-slate-600">
                          Jahr: <strong>{item.year}</strong> (korrekter Platz: {item.order})
                        </p>
                      )}
                    </div>
                  </div>
                  {!chronoChecked && (
                    <div className="flex gap-1">
                      <button
                        onClick={() => moveChrono(idx, -1)}
                        disabled={idx === 0}
                        className="p-1.5 rounded-lg bg-white border border-slate-300 hover:bg-slate-100 disabled:opacity-30 cursor-pointer"
                        aria-label="Nach oben"
                      >
                        <ArrowUp className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => moveChrono(idx, 1)}
                        disabled={idx === chronoOrder.length - 1}
                        className="p-1.5 rounded-lg bg-white border border-slate-300 hover:bg-slate-100 disabled:opacity-30 cursor-pointer"
                        aria-label="Nach unten"
                      >
                        <ArrowDown className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="flex gap-3">
            {!chronoChecked ? (
              <button
                onClick={checkChrono}
                className="px-5 py-2.5 rounded-xl bg-[#0f2544] text-white text-sm font-semibold cursor-pointer"
              >
                Reihenfolge prüfen
              </button>
            ) : (
              <button
                onClick={() => {
                  setChronoOrder(initChronoItems(chronoChallengeIdx));
                  setChronoChecked(false);
                }}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-800 text-white text-sm font-semibold cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                Neu mischen
              </button>
            )}
          </div>
        </div>
      )}

      {/* MODE 3: CAUSE & EFFECT */}
      {mode === 'cause' && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-slate-900">Ursache & Folge verbinden</h2>
              <p className="text-xs text-slate-500">
                1. Klicke links eine Ursache an. 2. Klicke rechts die passende historische Folge an!
              </p>
            </div>
            <button
              onClick={() => {
                setCeMatched([]);
                setCeSelectedCause(null);
                setCeFeedback(null);
              }}
              className="text-xs font-semibold text-slate-600 hover:text-slate-900 inline-flex items-center gap-1 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Zurücksetzen
            </button>
          </div>

          {ceFeedback && (
            <div className="p-3 rounded-xl bg-blue-50 border border-blue-200 text-sm text-blue-950">
              {ceFeedback}
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <span className="text-xs font-bold uppercase text-amber-800">Ursachen</span>
              {CAUSE_EFFECT_ITEMS.map((item) => {
                const matched = ceMatched.includes(item.id);
                const selected = ceSelectedCause === item.id;
                return (
                  <button
                    key={item.id}
                    disabled={matched}
                    onClick={() => setCeSelectedCause(item.id)}
                    className={`w-full p-3.5 rounded-xl border text-left text-sm transition cursor-pointer ${
                      matched
                        ? 'bg-emerald-50 border-emerald-400 text-emerald-900'
                        : selected
                        ? 'bg-[#0f2544] text-white border-[#0f2544]'
                        : 'bg-amber-50/50 border-amber-200 hover:border-amber-400 text-slate-800'
                    }`}
                  >
                    {matched && '✓ '}
                    {item.cause}
                  </button>
                );
              })}
            </div>
            <div className="space-y-2">
              <span className="text-xs font-bold uppercase text-rose-800">Folgen</span>
              {shuffledEffects.map((item) => {
                const matched = ceMatched.includes(item.id);
                return (
                  <button
                    key={item.id}
                    disabled={matched || !ceSelectedCause}
                    onClick={() => handleMatchEffect(item.id)}
                    className={`w-full p-3.5 rounded-xl border text-left text-sm transition cursor-pointer ${
                      matched
                        ? 'bg-emerald-50 border-emerald-400 text-emerald-900'
                        : ceSelectedCause
                        ? 'bg-white border-rose-300 hover:bg-rose-50 text-slate-800'
                        : 'bg-slate-50 border-slate-200 text-slate-500'
                    }`}
                  >
                    {matched && '✓ '}
                    {item.effect}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* MODE 4: TRUE OR FALSE */}
      {mode === 'tf' && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
          {tfFinished || !currentTf ? (
            <div className="text-center py-6 space-y-4">
              <h2 className="text-2xl font-bold text-slate-900">
                Richtig oder Falsch: {tfScore} / {filteredTf.length} korrekt!
              </h2>
              <button
                onClick={resetTf}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0f2544] text-white font-semibold text-sm cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" /> Nochmal
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex justify-between text-xs text-slate-500">
                <span>Aussage {tfIndex + 1} von {filteredTf.length}</span>
                <span className="font-bold">{currentTf.difficulty}</span>
              </div>
              <p className="text-lg font-bold text-slate-900 p-4 rounded-xl bg-slate-50 border border-slate-200">
                „{currentTf.statement}“
              </p>
              <div className="grid grid-cols-2 gap-3">
                <button
                  disabled={tfSelected !== null}
                  onClick={() => {
                    setTfSelected(true);
                    if (currentTf.isTrue) setTfScore((s) => s + 1);
                  }}
                  className="p-4 rounded-xl border-2 border-emerald-200 bg-emerald-50 hover:bg-emerald-100 text-emerald-950 font-bold flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
                >
                  <CheckCircle2 className="w-5 h-5" /> Richtig
                </button>
                <button
                  disabled={tfSelected !== null}
                  onClick={() => {
                    setTfSelected(false);
                    if (!currentTf.isTrue) setTfScore((s) => s + 1);
                  }}
                  className="p-4 rounded-xl border-2 border-rose-200 bg-rose-50 hover:bg-rose-100 text-rose-950 font-bold flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
                >
                  <XCircle className="w-5 h-5" /> Falsch
                </button>
              </div>
              {tfSelected !== null && (
                <div className="p-4 rounded-xl bg-blue-50 border border-blue-200 text-sm space-y-3">
                  <p>{currentTf.explanation}</p>
                  <button
                    onClick={() => {
                      if (tfIndex + 1 < filteredTf.length) {
                        setTfIndex(tfIndex + 1);
                        setTfSelected(null);
                      } else {
                        setTfFinished(true);
                        onRecordScore('Richtig oder Falsch', tfScore, filteredTf.length, tfScore * 10);
                      }
                    }}
                    className="px-4 py-2 rounded-lg bg-[#0f2544] text-white text-xs font-bold cursor-pointer"
                  >
                    {tfIndex + 1 < filteredTf.length ? 'Weiter →' : 'Ergebnis anzeigen'}
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* MODE 5: HISTORICAL DECISIONS */}
      {mode === 'decision' && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-5">
          <div className="flex flex-wrap gap-2">
            {DECISION_SCENARIOS.map((sc, idx) => (
              <button
                key={sc.id}
                onClick={() => {
                  setDecIdx(idx);
                  setDecChoiceId(null);
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer ${
                  decIdx === idx
                    ? 'bg-[#0f2544] text-white border-[#0f2544]'
                    : 'bg-slate-50 text-slate-700 border-slate-200'
                }`}
              >
                {sc.year}: {sc.role}
              </button>
            ))}
          </div>

          <div className="p-5 rounded-xl bg-[#0f2544] text-white space-y-2">
            <span className="text-xs font-bold uppercase text-amber-300">
              Entscheidungssituation · {currentDecision.year} · {currentDecision.difficulty}
            </span>
            <h2 className="text-xl font-bold">{currentDecision.title}</h2>
            <p className="text-sm text-slate-200 leading-relaxed">{currentDecision.situation}</p>
          </div>

          <div className="space-y-2.5">
            {currentDecision.choices.map((ch) => {
              const picked = decChoiceId === ch.id;
              return (
                <button
                  key={ch.id}
                  onClick={() => {
                    if (!decChoiceId) {
                      setDecChoiceId(ch.id);
                      onRecordScore('Entscheidungssituation', ch.isHistorical ? 1 : 0, 1, 20);
                    }
                  }}
                  className={`w-full p-4 rounded-xl border text-left transition cursor-pointer ${
                    decChoiceId
                      ? ch.isHistorical
                        ? 'bg-emerald-50 border-emerald-500'
                        : picked
                        ? 'bg-amber-50 border-amber-500'
                        : 'bg-slate-50 border-slate-200 opacity-70'
                      : 'bg-white border-slate-200 hover:border-[#0f2544] hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-semibold text-sm text-slate-900">{ch.label}</span>
                    {decChoiceId && ch.isHistorical && (
                      <span className="px-2 py-0.5 rounded text-xs font-bold bg-emerald-600 text-white shrink-0">
                        Historischer Weg
                      </span>
                    )}
                  </div>
                  {decChoiceId && (picked || ch.isHistorical) && (
                    <div className="mt-2 pt-2 border-t border-slate-200 text-xs sm:text-sm text-slate-700 space-y-1">
                      <p>{ch.outcome}</p>
                      <p className="text-slate-500 italic flex items-center gap-1">
                        <HelpCircle className="w-3.5 h-3.5 shrink-0" />
                        {ch.historicalNote}
                      </p>
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
