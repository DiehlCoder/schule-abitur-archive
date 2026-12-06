import React, { useState } from 'react';
import { CheckCircle2, Info, Mic, RefreshCw, Shuffle } from 'lucide-react';
import { ORAL_EXAM_QUESTIONS } from '../data/quizzesAndCards';
import { CARICATURES } from '../data/caricatures';

interface ExamSimViewProps {
  doneQuestionIds: string[];
  onCompleteQuestion: (qId: string, selfScore: number) => void;
}

const CRITERIA = [
  'Inhaltliche Richtigkeit',
  'Verwendung von Fachbegriffen',
  'Historische Zusammenhänge',
  'Argumentation & Urteilsbildung',
  'Freie Struktur & Ausdruck'
];

export const ExamSimView: React.FC<ExamSimViewProps> = ({
  doneQuestionIds,
  onCompleteQuestion
}) => {
  const [subMode, setSubMode] = useState<'questions' | 'draw3'>('questions');
  const [qIndex, setQIndex] = useState(0);
  const [userAnswer, setUserAnswer] = useState('');
  const [showFollowUp, setShowFollowUp] = useState(false);
  const [showModel, setShowModel] = useState(false);
  const [checkedTerms, setCheckedTerms] = useState<string[]>([]);
  const [criteriaChecks, setCriteriaChecks] = useState<boolean[]>(CRITERIA.map(() => false));

  // Random 3-of-5 caricature draw
  const drawThree = () => [...CARICATURES].sort(() => Math.random() - 0.5).slice(0, 3);
  const [drawnCars, setDrawnCars] = useState(drawThree);

  const currentQ = ORAL_EXAM_QUESTIONS[qIndex];

  const resetCurrent = (nextIdx: number) => {
    setQIndex(nextIdx);
    setUserAnswer('');
    setShowFollowUp(false);
    setShowModel(false);
    setCheckedTerms([]);
    setCriteriaChecks(CRITERIA.map(() => false));
  };

  const toggleTerm = (term: string) => {
    setCheckedTerms((prev) =>
      prev.includes(term) ? prev.filter((t) => t !== term) : [...prev, term]
    );
  };

  const handleSaveEvaluation = () => {
    const score = criteriaChecks.filter(Boolean).length;
    onCompleteQuestion(currentQ.id, score);
    const nextIdx = (qIndex + 1) % ORAL_EXAM_QUESTIONS.length;
    resetCurrent(nextIdx);
  };

  return (
    <div className="space-y-6">
      <div>
        <span className="text-xs font-bold uppercase tracking-wider text-rose-700">
          Freies Erklären ohne Hilfsmittel trainieren
        </span>
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">Mündliche Prüfungssimulation</h1>
        <p className="text-sm text-slate-600 mt-1">
          Übe echte Prüfungsfragen inklusive vertiefender Rückfragen – oder lose dir spontan 3
          deiner 5 Karikaturen für eine realistische Generalprobe aus!
        </p>
      </div>

      {/* Honest Offline Notice */}
      <div className="p-3.5 rounded-xl bg-blue-50 border border-blue-200 text-xs sm:text-sm text-blue-950 flex items-start gap-2.5">
        <Info className="w-4 h-4 text-blue-700 shrink-0 mt-0.5" />
        <span>
          <strong>Transparenter Hinweis:</strong> Diese App läuft komplett <strong>offline und ohne
          kostenpflichtige KI-API</strong>. Deshalb arbeitest du hier mit vorbereiteten Abitur-Fragen,
          Musterantworten, einer Pflichtbegriff-Checkliste und ehrlicher Selbsteinschätzung nach den
          5 hessischen Bewertungskriterien.
        </span>
      </div>

      {/* Mode Switch */}
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => setSubMode('questions')}
          className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold border transition cursor-pointer ${
            subMode === 'questions'
              ? 'bg-[#0f2544] text-white border-[#0f2544]'
              : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
          }`}
        >
          <Mic className="w-4 h-4" />
          Prüfungsgespräch (Frage für Frage)
        </button>
        <button
          onClick={() => setSubMode('draw3')}
          className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold border transition cursor-pointer ${
            subMode === 'draw3'
              ? 'bg-rose-600 text-white border-rose-600'
              : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
          }`}
        >
          <Shuffle className="w-4 h-4" />
          Spontane 3-aus-5-Karikaturen-Auslosung
        </button>
      </div>

      {/* MODE A: ORAL QUESTIONS */}
      {subMode === 'questions' && (
        <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-xs space-y-5">
          {/* Question Selector Strip */}
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
            <div className="flex flex-wrap gap-1.5">
              {ORAL_EXAM_QUESTIONS.map((q, idx) => {
                const done = doneQuestionIds.includes(q.id);
                return (
                  <button
                    key={q.id}
                    onClick={() => resetCurrent(idx)}
                    className={`w-8 h-8 rounded-lg text-xs font-bold border transition cursor-pointer ${
                      qIndex === idx
                        ? 'bg-[#0f2544] text-white border-[#0f2544]'
                        : done
                        ? 'bg-emerald-100 text-emerald-900 border-emerald-300'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>
            <span className="text-xs font-semibold text-slate-500">
              {doneQuestionIds.length}/{ORAL_EXAM_QUESTIONS.length} geübt
            </span>
          </div>

          {/* Examiner Question Card */}
          <div className="p-5 rounded-xl bg-[#0f2544] text-white space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-300">
              Frage {qIndex + 1} · {currentQ.category}
            </span>
            <h2 className="text-xl font-bold leading-snug">„{currentQ.question}“</h2>
            <p className="text-xs text-slate-300">
              Tipp: Sprich deine Antwort erst <strong>laut</strong> aus (ca. 45–60 Sekunden) und notiere unten deine Kernpunkte.
            </p>
          </div>

          {/* Free-text Answer Field */}
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase text-slate-600 block">
              Deine freie Antwort / Stichpunkte:
            </label>
            <textarea
              rows={4}
              value={userAnswer}
              onChange={(e) => setUserAnswer(e.target.value)}
              placeholder="Formuliere hier frei deine Erklärung (Ursachen, Ablauf, Folgen, Bewertung) …"
              className="w-full p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#0f2544]"
            />
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-2.5">
            {!showFollowUp && (
              <button
                onClick={() => setShowFollowUp(true)}
                className="px-4 py-2 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-950 font-semibold text-sm border border-amber-300 transition cursor-pointer"
              >
                Vertiefende Prüfer-Rückfrage einblenden
              </button>
            )}
            <button
              onClick={() => setShowModel(!showModel)}
              className="px-4 py-2 rounded-xl bg-[#0f2544] hover:bg-[#173660] text-white font-semibold text-sm transition cursor-pointer"
            >
              {showModel ? 'Musterantwort verbergen' : 'Musterantwort & Bewertungsbogen anzeigen'}
            </button>
          </div>

          {showFollowUp && (
            <div className="p-4 rounded-xl bg-amber-50 border border-amber-300 text-sm text-amber-950">
              <strong>Prüfer hakt nach:</strong> „{currentQ.followUp}“
            </div>
          )}

          {/* Model Answer + Self Assessment */}
          {showModel && (
            <div className="space-y-4 pt-3 border-t border-slate-200">
              <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 space-y-2 text-sm text-emerald-950">
                <p>
                  <strong>Musterantwort (Abiturniveau):</strong> {currentQ.modelAnswer}
                </p>
                <p className="text-xs text-emerald-800 pt-1 border-t border-emerald-200">
                  <strong>Was der Prüfer überprüft:</strong> {currentQ.examinerGoal}
                </p>
              </div>

              {/* Required Terms Checklist */}
              <div>
                <p className="text-xs font-bold uppercase text-slate-600 mb-2">
                  Welche dieser Pflichtbegriffe hast du in deiner Antwort verwendet? (abhaken)
                </p>
                <div className="flex flex-wrap gap-2">
                  {currentQ.requiredTerms.map((term) => {
                    const active = checkedTerms.includes(term);
                    return (
                      <button
                        key={term}
                        onClick={() => toggleTerm(term)}
                        className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition cursor-pointer ${
                          active
                            ? 'bg-emerald-600 text-white border-emerald-600'
                            : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
                        }`}
                      >
                        {active ? '✓ ' : '+ '}
                        {term}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 5-Criteria Self-Assessment */}
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2.5">
                <p className="text-xs font-bold uppercase text-slate-700">
                  Ehrliche Selbsteinschätzung (Hessen-Kriterien):
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {CRITERIA.map((crit, idx) => (
                    <label
                      key={crit}
                      className="flex items-center gap-2 text-sm text-slate-800 cursor-pointer bg-white p-2.5 rounded-lg border border-slate-200"
                    >
                      <input
                        type="checkbox"
                        checked={criteriaChecks[idx]}
                        onChange={() =>
                          setCriteriaChecks((prev) => prev.map((v, i) => (i === idx ? !v : v)))
                        }
                        className="w-4 h-4 accent-[#0f2544]"
                      />
                      <span>{crit}</span>
                    </label>
                  ))}
                </div>
                <button
                  onClick={handleSaveEvaluation}
                  className="mt-2 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm transition cursor-pointer"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  Bewertung speichern (+25 XP) & nächste Frage →
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* MODE B: RANDOM 3-OF-5 CARICATURE DRAW */}
      {subMode === 'draw3' && (
        <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-xs space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-bold text-slate-900">
                Deine spontane Prüfungs-Auslosung (3 aus 5)
              </h2>
              <p className="text-xs text-slate-500">
                Genau wie am Montag: Präseniere diese 3 Karikaturen nacheinander 3–4 Minuten frei laut – ohne Notizen!
              </p>
            </div>
            <button
              onClick={() => setDrawnCars(drawThree())}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#0f2544] text-white text-xs font-bold cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              Neu auslosen
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {drawnCars.map((c, idx) => (
              <div
                key={c.id}
                className="rounded-xl border border-slate-200 overflow-hidden bg-slate-50 flex flex-col"
              >
                <div className="px-3 py-2 bg-[#0f2544] text-white text-xs font-bold flex justify-between">
                  <span>Prüfungs-Bild {idx + 1}</span>
                  <span className="text-amber-300">{c.number}</span>
                </div>
                <div className="p-3 bg-white flex-1 flex items-center justify-center">
                  <img
                    src={c.imagePath}
                    alt={c.title}
                    className="max-h-52 object-contain"
                  />
                </div>
                <div className="p-3 border-t border-slate-200 text-xs">
                  <p className="font-bold text-slate-900">{c.title}</p>
                  <p className="text-slate-500 mt-0.5">{c.artistAndDate}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
