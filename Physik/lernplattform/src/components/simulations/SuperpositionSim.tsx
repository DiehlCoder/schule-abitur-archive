import React, { useState } from 'react';
import { Formula } from '../MathText';

export const SuperpositionSim: React.FC = () => {
  const [mode, setMode] = useState<'waves' | 'acoustic'>('waves');
  const [deltaLambda, setDeltaLambda] = useState(0.5); // in multiples of lambda
  const [speakerDist, setSpeakerDist] = useState(4.0); // m (matches Akustische Inteferenz.jpeg)
  const [micY, setMicY] = useState(3.0); // m
  const [micX, setMicX] = useState(0.0); // m (0 = directly under L1!)
  const [freq, setFreq] = useState(340); // Hz

  const cSound = 340;
  const lambdaSound = cSound / freq;

  // Wave superposition view
  const W = 560;
  const H = 220;
  const midY = H / 2;
  const amp = 42;
  const pts1: string[] = [];
  const pts2: string[] = [];
  const ptsSum: string[] = [];

  for (let i = 0; i <= 200; i++) {
    const xFrac = i / 200;
    const xPx = 20 + xFrac * (W - 40);
    const phi1 = 2 * Math.PI * (xFrac * 3);
    const phi2 = 2 * Math.PI * (xFrac * 3 - deltaLambda);
    const y1 = amp * Math.sin(phi1);
    const y2 = amp * Math.sin(phi2);
    pts1.push(`${xPx.toFixed(1)},${(midY - y1).toFixed(1)}`);
    pts2.push(`${xPx.toFixed(1)},${(midY - y2).toFixed(1)}`);
    ptsSum.push(`${xPx.toFixed(1)},${(midY - (y1 + y2)).toFixed(1)}`);
  }

  const frac = ((deltaLambda % 1) + 1) % 1;
  const isConstructive = frac < 0.06 || frac > 0.94;
  const isDestructive = Math.abs(frac - 0.5) < 0.06;

  // Acoustic 2-speaker geometry (L1 at x=0, y=0; L2 at x=speakerDist, y=0; Mic at micX, micY)
  const s1 = Math.hypot(micX - 0, micY);
  const s2 = Math.hypot(micX - speakerDist, micY);
  const deltaS = Math.abs(s2 - s1);
  const ratio = deltaS / lambdaSound;
  const fracAc = ((ratio % 1) + 1) % 1;
  const acConstructive = fracAc < 0.08 || fracAc > 0.92;
  const acDestructive = Math.abs(fracAc - 0.5) < 0.08;

  // Map acoustic coords to SVG
  const aW = 560;
  const aH = 250;
  const toSvgX = (x: number) => 110 + (x / 6) * 340;
  const toSvgY = (y: number) => 40 + (y / 5) * 185;

  return (
    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#121721] p-5 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h4 className="text-base font-semibold text-slate-900 dark:text-slate-100">
            Superposition & Interferenz (ohne Näherung)
          </h4>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Vergleiche die Überlagerung zweier Wellenzüge mit der exakten Zweiquellen-Geometrie (<code className="font-mono">Akustische Inteferenz.jpeg</code>).
          </p>
        </div>
        <div className="inline-flex rounded-lg border border-slate-200 dark:border-slate-700 p-0.5 bg-slate-100 dark:bg-slate-900">
          <button
            type="button"
            onClick={() => setMode('waves')}
            className={`px-3 py-1 text-xs font-medium rounded-md transition-colors ${
              mode === 'waves'
                ? 'bg-indigo-600 text-white'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900'
            }`}
          >
            1D-Wellenzüge
          </button>
          <button
            type="button"
            onClick={() => setMode('acoustic')}
            className={`px-3 py-1 text-xs font-medium rounded-md transition-colors ${
              mode === 'acoustic'
                ? 'bg-indigo-600 text-white'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900'
            }`}
          >
            2 Lautsprecher (Pythagoras)
          </button>
        </div>
      </div>

      {mode === 'waves' ? (
        <>
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200/70 dark:border-slate-800 p-3">
            <div className="flex items-center gap-4 text-xs">
              <span className="inline-flex items-center gap-1.5">
                <span className="w-3 h-0.5 bg-sky-500 inline-block" /> Welle 1
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-3 h-0.5 bg-amber-500 inline-block" /> Welle 2 (verschoben)
              </span>
              <span className="inline-flex items-center gap-1.5 font-semibold">
                <span className="w-3 h-1 bg-indigo-500 inline-block rounded" /> Summe (Resultierende)
              </span>
            </div>
            <span
              className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                isConstructive
                  ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-300'
                  : isDestructive
                  ? 'bg-rose-500/15 text-rose-600 dark:text-rose-300'
                  : 'bg-slate-500/15 text-slate-600 dark:text-slate-300'
              }`}
            >
              {isConstructive
                ? 'Konstruktive Interferenz (Maximum)'
                : isDestructive
                ? 'Destruktive Interferenz (Auslöschung!)'
                : 'Teilweise Überlagerung'}
            </span>
          </div>

          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#0d1118] p-2">
            <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto">
              <line x1={20} y1={midY} x2={W - 20} y2={midY} stroke="currentColor" strokeOpacity={0.2} />
              <polyline fill="none" stroke="#0ea5e9" strokeWidth={1.8} strokeDasharray="5 3" points={pts1.join(' ')} />
              <polyline fill="none" stroke="#f59e0b" strokeWidth={1.8} strokeDasharray="5 3" points={pts2.join(' ')} />
              <polyline fill="none" stroke="#6366f1" strokeWidth={3} points={ptsSum.join(' ')} />
            </svg>
          </div>

          <div className="space-y-3">
            <label className="block space-y-1">
              <div className="flex justify-between text-xs">
                <span className="font-medium text-slate-700 dark:text-slate-300">
                  Gangunterschied Δs (in Wellenlängen λ)
                </span>
                <span className="font-mono font-semibold text-indigo-500">
                  Δs = {deltaLambda.toFixed(2)} · λ
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={3}
                step={0.05}
                value={deltaLambda}
                onChange={(e) => setDeltaLambda(Number(e.target.value))}
                className="w-full"
              />
            </label>
            <div className="flex flex-wrap gap-2">
              {[0, 0.5, 1.0, 1.5, 2.0].map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setDeltaLambda(preset)}
                  className="px-2.5 py-1 text-xs font-mono rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-indigo-500/10 hover:border-indigo-500/40 transition-colors"
                >
                  Δs = {preset} λ
                </button>
              ))}
            </div>
          </div>
        </>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
            <div className="rounded-xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200/70 dark:border-slate-800 p-3">
              <div className="text-[11px] uppercase text-slate-500">Weglängen (Pythagoras)</div>
              <Formula
                tex={`s_1 = ${s1.toFixed(2)}\\,\\text{m},\\quad s_2 = ${s2.toFixed(2)}\\,\\text{m}`}
              />
            </div>
            <div className="rounded-xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200/70 dark:border-slate-800 p-3">
              <div className="text-[11px] uppercase text-slate-500">Gangunterschied & Wellenlänge</div>
              <Formula
                tex={`\\Delta s = ${deltaS.toFixed(2)}\\,\\text{m},\\quad \\lambda = ${lambdaSound.toFixed(2)}\\,\\text{m}`}
              />
            </div>
            <div
              className={`rounded-xl border p-3 ${
                acConstructive
                  ? 'bg-emerald-500/10 border-emerald-500/30'
                  : acDestructive
                  ? 'bg-rose-500/10 border-rose-500/30'
                  : 'bg-slate-50 dark:bg-slate-900/70 border-slate-200/70 dark:border-slate-800'
              }`}
            >
              <div className="text-[11px] uppercase text-slate-500">Verhältnis Δs / λ</div>
              <div className="font-mono font-semibold text-sm mt-0.5">
                {ratio.toFixed(2)} · λ →{' '}
                {acConstructive ? 'Maximum!' : acDestructive ? 'Minimum!' : 'Dazwischen'}
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#0d1118] p-2">
            <svg viewBox={`0 0 ${aW} ${aH}`} className="w-full h-auto">
              {/* Wavefronts around L1 and L2 */}
              {[1, 2, 3, 4, 5].map((k) => {
                const rPx = (k * lambdaSound / 6) * 340;
                return (
                  <g key={k} opacity={0.22}>
                    <circle cx={toSvgX(0)} cy={toSvgY(0)} r={rPx} fill="none" stroke="#0ea5e9" strokeWidth={1.2} />
                    <circle cx={toSvgX(speakerDist)} cy={toSvgY(0)} r={rPx} fill="none" stroke="#f59e0b" strokeWidth={1.2} />
                  </g>
                );
              })}
              {/* Distance lines */}
              <line
                x1={toSvgX(0)}
                y1={toSvgY(0)}
                x2={toSvgX(micX)}
                y2={toSvgY(micY)}
                stroke="#0ea5e9"
                strokeWidth={2}
              />
              <line
                x1={toSvgX(speakerDist)}
                y1={toSvgY(0)}
                x2={toSvgX(micX)}
                y2={toSvgY(micY)}
                stroke="#f59e0b"
                strokeWidth={2}
              />
              {/* Speakers */}
              <circle cx={toSvgX(0)} cy={toSvgY(0)} r={7} fill="#0ea5e9" />
              <text x={toSvgX(0)} y={toSvgY(0) - 12} textAnchor="middle" className="fill-sky-500 text-xs font-semibold">
                L₁ (0 m)
              </text>
              <circle cx={toSvgX(speakerDist)} cy={toSvgY(0)} r={7} fill="#f59e0b" />
              <text
                x={toSvgX(speakerDist)}
                y={toSvgY(0) - 12}
                textAnchor="middle"
                className="fill-amber-500 text-xs font-semibold"
              >
                L₂ ({speakerDist.toFixed(1)} m)
              </text>
              {/* Microphone */}
              <circle
                cx={toSvgX(micX)}
                cy={toSvgY(micY)}
                r={7}
                fill={acConstructive ? '#10b981' : acDestructive ? '#f43f5e' : '#6366f1'}
              />
              <text
                x={toSvgX(micX) + 12}
                y={toSvgY(micY) + 4}
                className="fill-slate-700 dark:fill-slate-200 text-xs font-semibold"
              >
                Mikrofon Q ({micX.toFixed(1)} m | {micY.toFixed(1)} m)
              </text>
            </svg>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <label className="space-y-1">
              <div className="flex justify-between text-xs">
                <span>Lautsprecherabstand</span>
                <span className="font-mono font-semibold">{speakerDist.toFixed(1)} m</span>
              </div>
              <input
                type="range"
                min={1}
                max={6}
                step={0.5}
                value={speakerDist}
                onChange={(e) => setSpeakerDist(Number(e.target.value))}
                className="w-full"
              />
            </label>
            <label className="space-y-1">
              <div className="flex justify-between text-xs">
                <span>Mikrofon x-Position</span>
                <span className="font-mono font-semibold">{micX.toFixed(1)} m</span>
              </div>
              <input
                type="range"
                min={-1}
                max={5}
                step={0.2}
                value={micX}
                onChange={(e) => setMicX(Number(e.target.value))}
                className="w-full"
              />
            </label>
            <label className="space-y-1">
              <div className="flex justify-between text-xs">
                <span>Mikrofon y-Abstand</span>
                <span className="font-mono font-semibold">{micY.toFixed(1)} m</span>
              </div>
              <input
                type="range"
                min={1}
                max={4.5}
                step={0.2}
                value={micY}
                onChange={(e) => setMicY(Number(e.target.value))}
                className="w-full"
              />
            </label>
            <label className="space-y-1">
              <div className="flex justify-between text-xs">
                <span>Frequenz f</span>
                <span className="font-mono font-semibold">{freq} Hz</span>
              </div>
              <input
                type="range"
                min={100}
                max={850}
                step={10}
                value={freq}
                onChange={(e) => setFreq(Number(e.target.value))}
                className="w-full"
              />
            </label>
          </div>
        </>
      )}
    </div>
  );
};
