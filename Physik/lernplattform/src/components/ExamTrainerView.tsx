import React, { useEffect, useState } from 'react';
import {
  ClipboardCheck,
  Clock,
  Play,
  Pause,
  RotateCcw,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  ChevronLeft,
} from 'lucide-react';
import { MOCK_EXAMS } from '../data/mockExams';
import { CHAPTERS } from '../data/chapters';
import type { MockExam } from '../types/learning';
import { MathText } from './MathText';
import { useProgress } from '../context/ProgressContext';

interface ExamTrainerViewProps {
  onSelectChapter: (chapterId: string) => void;
}

function toOberstufePoints(percent: number): number {
  if (percent >= 95) return 15;
  if (percent >= 90) return 14;
  if (percent >= 85) return 13;
  if (percent >= 80) return 12;
  if (percent >= 75) return 11;
  if (percent >= 70) return 10;
  if (percent >= 65) return 9;
  if (percent >= 60) return 8;
  if (percent >= 55) return 7;
  if (percent >= 50) return 6;
  if (percent >= 45) return 5;
  if (percent >= 40) return 4;
  if (percent >= 33) return 3;
  if (percent >= 27) return 2;
  if (percent >= 20) return 1;
  return 0;
}

const ExamMaterialSvg: React.FC<{ type: MockExam['materialSvgType'] }> = ({ type }) => {
  if (type === 'gitter_medium') {
    return (
      <svg viewBox="0 0 460 150" className="w-full max-w-lg mx-auto h-auto rounded-xl bg-[#0b0e14] p-2">
        <rect x={12} y={62} width={38} height={26} rx={4} fill="#334155" />
        <text x={31} y={78} textAnchor="middle" className="fill-slate-200 text-[9px]">Laser</text>
        <line x1={50} y1={75} x2={140} y2={75} stroke="#22c55e" strokeWidth={3} />
        <rect x={140} y={24} width={220} height={102} fill="#38bdf8" fillOpacity={0.14} stroke="#64748b" />
        <line x1={140} y1={24} x2={140} y2={126} stroke="#f8fafc" strokeWidth={3} strokeDasharray="4 3" />
        <rect x={142} y={24} width={7} height={102} fill="#f59e0b" fillOpacity={0.75} />
        <line x1={140} y1={75} x2={360} y2={75} stroke="#22c55e" strokeWidth={1.5} strokeDasharray="4 4" />
        <line x1={140} y1={75} x2={360} y2={38} stroke="#22c55e" strokeWidth={1.8} />
        <line x1={140} y1={75} x2={360} y2={112} stroke="#22c55e" strokeWidth={1.8} />
        <text x={140} y={16} textAnchor="middle" className="fill-slate-300 text-[9px]">Gitter (600/mm) + Beschichtung</text>
        <text x={250} y={142} textAnchor="middle" className="fill-slate-400 text-[10px]">Küvette E = 0,20 m (Luft / Ethanol)</text>
        <text x={402} y={78} textAnchor="middle" className="fill-slate-300 text-[10px]">Schirm</text>
      </svg>
    );
  }
  if (type === 'akustik_cd') {
    return (
      <svg viewBox="0 0 460 150" className="w-full max-w-lg mx-auto h-auto rounded-xl bg-[#0b0e14] p-2">
        <circle cx={60} cy={30} r={6} fill="#0ea5e9" />
        <text x={60} y={18} textAnchor="middle" className="fill-sky-400 text-[10px]">L₁</text>
        <circle cx={180} cy={30} r={6} fill="#f59e0b" />
        <text x={180} y={18} textAnchor="middle" className="fill-amber-400 text-[10px]">L₂ (3,0 m)</text>
        <circle cx={60} cy={125} r={6} fill="#10b981" />
        <text x={42} y={129} className="fill-emerald-400 text-[10px]">M</text>
        <line x1={60} y1={30} x2={60} y2={125} stroke="#0ea5e9" strokeWidth={2} />
        <line x1={180} y1={30} x2={60} y2={125} stroke="#f59e0b" strokeWidth={2} />
        <text x={82} y={84} className="fill-slate-400 text-[9px]">4,0 m</text>
        {/* DVD schematic right */}
        <line x1={270} y1={120} x2={430} y2={120} stroke="#cbd5e1" strokeWidth={3} />
        <line x1={350} y1={25} x2={350} y2={120} stroke="#ef4444" strokeWidth={2.5} />
        <line x1={350} y1={120} x2={425} y2={78} stroke="#ef4444" strokeWidth={2} strokeDasharray="4 2" />
        <text x={350} y={18} textAnchor="middle" className="fill-rose-400 text-[9px]">Laser (650 nm)</text>
        <text x={410} y={112} textAnchor="middle" className="fill-amber-400 text-[9px]">28,6°</text>
        <text x={350} y={138} textAnchor="middle" className="fill-slate-400 text-[9px]">DVD-Rillenebene</text>
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 460 150" className="w-full max-w-lg mx-auto h-auto rounded-xl bg-[#0b0e14] p-2">
      {/* Refraction left */}
      <rect x={20} y={75} width={190} height={60} fill="#6366f1" fillOpacity={0.22} />
      <line x1={20} y1={75} x2={210} y2={75} stroke="#94a3b8" />
      <line x1={115} y1={18} x2={115} y2={135} stroke="#64748b" strokeDasharray="4 3" />
      <line x1={60} y1={20} x2={115} y2={75} stroke="#38bdf8" strokeWidth={2.5} />
      <line x1={115} y1={75} x2={145} y2={132} stroke="#818cf8" strokeWidth={2.5} />
      <text x={85} y={40} className="fill-sky-400 text-[10px]">45°</text>
      <text x={32} y={126} className="fill-slate-300 text-[9px]">Glas (n = 1,53)</text>
      {/* Soap film right */}
      <rect x={260} y={55} width={180} height={42} fill="#38bdf8" fillOpacity={0.25} stroke="#38bdf8" />
      <text x={350} y={80} textAnchor="middle" className="fill-sky-300 text-[10px]">Seifenlamelle (n = 1,33, Dicke d)</text>
      <text x={350} y={36} textAnchor="middle" className="fill-slate-400 text-[9px]">Luft (n = 1,00) · Phasensprung oben</text>
      <text x={350} y={120} textAnchor="middle" className="fill-slate-400 text-[9px]">Luft (n = 1,00) · kein Phasensprung unten</text>
    </svg>
  );
};

export const ExamTrainerView: React.FC<ExamTrainerViewProps> = ({ onSelectChapter }) => {
  const { progress, recordExamAttempt } = useProgress();
  const [selectedExam, setSelectedExam] = useState<MockExam | null>(null);
  const [secondsLeft, setSecondsLeft] = useState(90 * 60);
  const [timerRunning, setTimerRunning] = useState(false);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [checkedRubrics, setCheckedRubrics] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!timerRunning || !selectedExam || submitted) return;
    const id = window.setInterval(() => {
      setSecondsLeft((s) => (s > 0 ? s - 1 : 0));
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerRunning, selectedExam, submitted]);

  const startExam = (exam: MockExam) => {
    setSelectedExam(exam);
    setSecondsLeft(exam.durationMinutes * 60);
    setTimerRunning(true);
    setAnswers({});
    setSubmitted(false);
    setCheckedRubrics({});
  };

  const handleSubmitExam = () => {
    if (!selectedExam) return;
    setTimerRunning(false);
    setSubmitted(true);

    // Pre-check numeric rubric items automatically if numeric answer is correct!
    const initialChecks: Record<string, boolean> = {};
    selectedExam.subtasks.forEach((st) => {
      if (st.inputType === 'numeric' && st.expectedValue !== undefined) {
        const val = parseFloat((answers[st.id] ?? '').replace(',', '.').trim());
        const tol = st.tolerancePercent ?? 2;
        const ok =
          !Number.isNaN(val) &&
          (st.expectedValue === 0
            ? Math.abs(val) <= 0.05
            : Math.abs(val - st.expectedValue) <= Math.abs(st.expectedValue) * (tol / 100) + 0.05);
        if (ok) {
          st.rubric.forEach((_, rIdx) => {
            initialChecks[`${st.id}-${rIdx}`] = true;
          });
        }
      }
    });
    setCheckedRubrics(initialChecks);
  };

  const finalizeScore = () => {
    if (!selectedExam) return;
    let earned = 0;
    const weakSet = new Set<string>();
    selectedExam.subtasks.forEach((st) => {
      let subEarned = 0;
      st.rubric.forEach((r, idx) => {
        if (checkedRubrics[`${st.id}-${idx}`]) subEarned += r.points;
      });
      earned += subEarned;
      if (subEarned < st.points * 0.65) {
        weakSet.add(st.chapterId);
      }
    });
    recordExamAttempt({
      examId: selectedExam.id,
      timestamp: Date.now(),
      earnedPoints: earned,
      totalPoints: selectedExam.totalPoints,
      weakChapterIds: Array.from(weakSet),
    });
  };

  const formatTime = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  // Exam selection screen
  if (!selectedExam) {
    return (
      <div className="max-w-5xl mx-auto space-y-6 pb-16">
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#121721] p-6 space-y-2">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-rose-600 dark:text-rose-400">
            <ClipboardCheck className="w-4 h-4" /> LK-Klausurtrainer (Hessen Q3)
          </div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
            3 vollständige Probeklausuren unter Realbedingungen
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Alle Probeklausuren sind ausdrücklich als <strong>eigene LK-Übungsklausuren</strong> auf Basis deiner Unterrichtsmaterialien konstruiert – mit 90-Minuten-Timer, Material-Abbildungen, Erwartungshorizont und 0–15 Notenpunkten.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4">
          {MOCK_EXAMS.map((exam) => {
            const lastAttempt = progress.examAttempts.find((a) => a.examId === exam.id);
            return (
              <div
                key={exam.id}
                className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#121721] p-6 flex flex-wrap items-center justify-between gap-4"
              >
                <div className="space-y-1.5 max-w-2xl">
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="px-2.5 py-0.5 rounded-full bg-violet-500/10 text-violet-600 dark:text-violet-300 border border-violet-500/25 font-medium">
                      Eigene Probeklausur (LK-Niveau)
                    </span>
                    <span className="inline-flex items-center gap-1 text-slate-500">
                      <Clock className="w-3.5 h-3.5" /> {exam.durationMinutes} min
                    </span>
                    <span className="font-mono text-slate-500">{exam.totalPoints} BE</span>
                    {lastAttempt && (
                      <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-300 font-semibold">
                        Letzter Versuch: {lastAttempt.earnedPoints}/{lastAttempt.totalPoints} BE (
                        {toOberstufePoints((lastAttempt.earnedPoints / lastAttempt.totalPoints) * 100)} NP)
                      </span>
                    )}
                  </div>
                  <h2 className="text-lg font-bold text-slate-900 dark:text-white">{exam.title}</h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{exam.subtitle}</p>
                </div>

                <button
                  type="button"
                  onClick={() => startExam(exam)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold transition-colors shrink-0"
                >
                  Klausur starten <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // Compute live score when submitted
  let earnedPoints = 0;
  const weakChapterIds = new Set<string>();
  if (submitted) {
    selectedExam.subtasks.forEach((st) => {
      let subEarned = 0;
      st.rubric.forEach((r, idx) => {
        if (checkedRubrics[`${st.id}-${idx}`]) subEarned += r.points;
      });
      earnedPoints += subEarned;
      if (subEarned < st.points * 0.65) weakChapterIds.add(st.chapterId);
    });
  }
  const pct = Math.round((earnedPoints / selectedExam.totalPoints) * 100);
  const notenpunkte = toOberstufePoints(pct);

  return (
    <div className="max-w-5xl mx-auto space-y-6 pb-16">
      {/* Sticky Exam Top Bar */}
      <div className="sticky top-0 z-20 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-[#121721]/95 backdrop-blur p-4 flex flex-wrap items-center justify-between gap-3 shadow-sm">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setSelectedExam(null)}
            className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <div>
            <div className="text-sm font-bold text-slate-900 dark:text-white">
              {selectedExam.title}
            </div>
            <div className="text-xs text-slate-500">{selectedExam.totalPoints} BE gesamt</div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-900 font-mono text-sm font-bold text-indigo-600 dark:text-indigo-400">
            <Clock className="w-4 h-4" />
            {formatTime(secondsLeft)}
          </div>
          {!submitted && (
            <>
              <button
                type="button"
                onClick={() => setTimerRunning((r) => !r)}
                className="p-2 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800"
                title={timerRunning ? 'Timer pausieren' : 'Timer fortsetzen'}
              >
                {timerRunning ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              </button>
              <button
                type="button"
                onClick={() => setSecondsLeft(selectedExam.durationMinutes * 60)}
                className="p-2 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800"
                title="Timer zurücksetzen"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleSubmitExam}
                className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold"
              >
                Abgeben & auswerten
              </button>
            </>
          )}
        </div>
      </div>

      {/* Material Box */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#121721] p-6 space-y-4">
        <div className="text-xs text-slate-500">{selectedExam.originNote}</div>
        <h2 className="text-base font-bold text-slate-900 dark:text-white">
          {selectedExam.materialTitle}
        </h2>
        <div className="space-y-2 text-sm text-slate-700 dark:text-slate-200">
          {selectedExam.materialDescription.map((p, i) => (
            <p key={i}>
              <MathText text={p} />
            </p>
          ))}
        </div>
        <ExamMaterialSvg type={selectedExam.materialSvgType} />
      </div>

      {/* Subtasks */}
      <div className="space-y-4">
        {selectedExam.subtasks.map((st) => (
          <div
            key={st.id}
            className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#121721] p-6 space-y-4"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-lg bg-indigo-500/10 text-indigo-600 dark:text-indigo-300 text-xs font-bold">
                  {st.label}
                </span>
                <span className="text-xs font-semibold text-slate-500">{st.operator}</span>
              </div>
              <span className="text-xs font-mono font-bold text-slate-500">{st.points} BE</span>
            </div>

            <p className="text-sm text-slate-800 dark:text-slate-100 leading-relaxed">
              <MathText text={st.prompt} />
            </p>

            {st.inputType === 'numeric' ? (
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  disabled={submitted}
                  value={answers[st.id] ?? ''}
                  onChange={(e) => setAnswers((prev) => ({ ...prev, [st.id]: e.target.value }))}
                  placeholder="Endergebnis eingeben…"
                  className="w-56 px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0b0e14] text-sm font-mono focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
                {st.unit && <span className="text-sm font-mono text-slate-500">{st.unit}</span>}
              </div>
            ) : (
              <textarea
                rows={4}
                disabled={submitted}
                value={answers[st.id] ?? ''}
                onChange={(e) => setAnswers((prev) => ({ ...prev, [st.id]: e.target.value }))}
                placeholder="Formuliere hier deine physikalische Begründung bzw. Herleitung…"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0b0e14] text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            )}

            {/* Evaluation & Rubric after submit */}
            {submitted && (
              <div className="rounded-xl bg-slate-50 dark:bg-[#0d1118] border border-slate-200 dark:border-slate-800 p-4 space-y-3 text-xs">
                <div className="font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                  Musterlösung & Erwartungshorizont (Hake erfüllte Kriterien ab)
                </div>
                <div className="space-y-1 text-slate-700 dark:text-slate-200 text-sm">
                  {st.modelSolution.map((line, i) => (
                    <p key={i}>
                      <MathText text={line} />
                    </p>
                  ))}
                </div>
                <div className="space-y-1.5 pt-2 border-t border-slate-200 dark:border-slate-800">
                  {st.rubric.map((r, rIdx) => {
                    const key = `${st.id}-${rIdx}`;
                    return (
                      <label key={key} className="flex items-start gap-2.5 cursor-pointer py-1">
                        <input
                          type="checkbox"
                          checked={Boolean(checkedRubrics[key])}
                          onChange={(e) =>
                            setCheckedRubrics((prev) => ({ ...prev, [key]: e.target.checked }))
                          }
                          className="mt-0.5"
                        />
                        <span className="flex-1 text-slate-700 dark:text-slate-200">
                          <MathText text={r.criterion} />
                        </span>
                        <span className="font-mono font-semibold text-indigo-500 shrink-0">
                          +{r.points} BE
                        </span>
                      </label>
                    );
                  })}
                </div>
                <div className="rounded-lg bg-rose-500/10 border border-rose-500/20 p-2.5 text-rose-700 dark:text-rose-300">
                  <strong>Typische Fehlerquelle: </strong>
                  <MathText text={st.commonPitfall} />
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Final Score Summary */}
      {submitted && (
        <div className="rounded-2xl border border-indigo-500/30 bg-indigo-500/10 p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-300">
                Dein Klausurergebnis
              </div>
              <div className="text-2xl font-bold text-slate-900 dark:text-white mt-0.5">
                {earnedPoints} / {selectedExam.totalPoints} BE ({pct} %) ·{' '}
                <span className="text-indigo-600 dark:text-indigo-400">{notenpunkte} Notenpunkte</span>
              </div>
            </div>
            <button
              type="button"
              onClick={finalizeScore}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold"
            >
              <CheckCircle2 className="w-4 h-4" /> Ergebnis im Fortschritt speichern
            </button>
          </div>

          {weakChapterIds.size > 0 && (
            <div className="space-y-2 pt-2 border-t border-indigo-500/20">
              <div className="text-xs font-semibold flex items-center gap-1.5 text-amber-700 dark:text-amber-300">
                <AlertTriangle className="w-4 h-4" /> Empfohlene Kapitel zur gezielten Wiederholung:
              </div>
              <div className="flex flex-wrap gap-2">
                {Array.from(weakChapterIds).map((cid) => {
                  const ch = CHAPTERS.find((c) => c.id === cid);
                  if (!ch) return null;
                  return (
                    <button
                      key={cid}
                      type="button"
                      onClick={() => onSelectChapter(cid)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white dark:bg-[#121721] border border-indigo-500/30 text-xs font-semibold text-indigo-600 dark:text-indigo-300 hover:bg-indigo-500/10"
                    >
                      Kapitel {ch.number}: {ch.shortTitle} <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
