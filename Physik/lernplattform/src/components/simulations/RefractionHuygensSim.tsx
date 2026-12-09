import React, { useState } from 'react';
import { Formula } from '../MathText';

const PRESETS = [
  { label: 'Luft → Wasser', n1: 1.0, n2: 1.33 },
  { label: 'Luft → Plexiglas', n1: 1.0, n2: 1.5 },
  { label: 'Luft → Glas', n1: 1.0, n2: 1.53 },
  { label: 'Wasser → Luft (Totalrefl.)', n1: 1.33, n2: 1.0 },
  { label: 'Diamant → Luft', n1: 2.42, n2: 1.0 },
];

export const RefractionHuygensSim: React.FC = () => {
  const [alphaDeg, setAlphaDeg] = useState(30); // matches A2!
  const [n1, setN1] = useState(1.0);
  const [n2, setN2] = useState(1.33);
  const [showWavefronts, setShowWavefronts] = useState(true);

  const alphaRad = (alphaDeg * Math.PI) / 180;
  const sinBeta = (n1 / n2) * Math.sin(alphaRad);
  const isTotalReflection = Math.abs(sinBeta) > 1;
  const betaRad = isTotalReflection ? alphaRad : Math.asin(sinBeta);
  const betaDeg = (betaRad * 180) / Math.PI;
  const critDeg = n1 > n2 ? (Math.asin(n2 / n1) * 180) / Math.PI : null;
  const deviation = isTotalReflection ? 0 : Math.abs(alphaDeg - betaDeg);

  // SVG geometry
  const W = 540;
  const H = 300;
  const cx = W / 2;
  const cy = H / 2;
  const rayLen = 135;

  const inX = cx - rayLen * Math.sin(alphaRad);
  const inY = cy - rayLen * Math.cos(alphaRad);
  const reflX = cx + rayLen * Math.sin(alphaRad);
  const reflY = cy - rayLen * Math.cos(alphaRad);
  const outX = cx + rayLen * Math.sin(betaRad);
  const outY = cy + rayLen * Math.cos(betaRad);

  // Wavefront spacing proportional to 1/n
  const lam1 = 26 / n1;
  const lam2 = 26 / n2;

  const drawWavefronts = (
    dirX: number,
    dirY: number,
    spacing: number,
    startDist: number,
    endDist: number,
    color: string
  ) => {
    const perpX = -dirY;
    const perpY = dirX;
    const lines: React.ReactNode[] = [];
    for (let d = startDist; d <= endDist; d += spacing) {
      const mx = cx + dirX * d;
      const my = cy + dirY * d;
      lines.push(
        <line
          key={`${color}-${d.toFixed(1)}`}
          x1={mx - perpX * 26}
          y1={my - perpY * 26}
          x2={mx + perpX * 26}
          y2={my + perpY * 26}
          stroke={color}
          strokeWidth={1.6}
          strokeOpacity={0.7}
        />
      );
    }
    return lines;
  };

  return (
    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#121721] p-5 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h4 className="text-base font-semibold text-slate-900 dark:text-slate-100">
            Brechungsgesetz, Wellenfronten (Huygens) & Totalreflexion
          </h4>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Standardwerte: Aufgabe A2 (<code className="font-mono">10_11_2026.jpeg</code>, Luft → Wasser, α = 30°).
          </p>
        </div>
        <label className="inline-flex items-center gap-2 text-xs font-medium cursor-pointer select-none">
          <input
            type="checkbox"
            checked={showWavefronts}
            onChange={(e) => setShowWavefronts(e.target.checked)}
            className="rounded border-slate-300"
          />
          Huygens-Wellenfronten anzeigen
        </label>
      </div>

      {/* Presets */}
      <div className="flex flex-wrap gap-2">
        {PRESETS.map((p) => (
          <button
            key={p.label}
            type="button"
            onClick={() => {
              setN1(p.n1);
              setN2(p.n2);
            }}
            className={`px-2.5 py-1 rounded-lg text-xs border transition-colors ${
              Math.abs(n1 - p.n1) < 0.01 && Math.abs(n2 - p.n2) < 0.01
                ? 'bg-indigo-600 text-white border-indigo-600'
                : 'border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            {p.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
        <div className="lg:col-span-7 rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden bg-slate-50 dark:bg-[#0d1118]">
          <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto">
            {/* Medium 1 & Medium 2 fills */}
            <rect x={0} y={0} width={W} height={cy} fill="#38bdf8" fillOpacity={Math.max(0.03, (n1 - 1) * 0.16)} />
            <rect x={0} y={cy} width={W} height={cy} fill="#6366f1" fillOpacity={Math.max(0.04, (n2 - 1) * 0.18)} />

            {/* Interface & Normal */}
            <line x1={0} y1={cy} x2={W} y2={cy} stroke="currentColor" strokeOpacity={0.45} strokeWidth={1.5} />
            <line
              x1={cx}
              y1={14}
              x2={cx}
              y2={H - 14}
              stroke="currentColor"
              strokeOpacity={0.35}
              strokeDasharray="5 4"
            />

            {/* Huygens wavefronts */}
            {showWavefronts && (
              <>
                {drawWavefronts(-Math.sin(alphaRad), -Math.cos(alphaRad), lam1, 20, 120, '#0ea5e9')}
                {!isTotalReflection &&
                  drawWavefronts(Math.sin(betaRad), Math.cos(betaRad), lam2, 20, 120, '#6366f1')}
                {/* Elementary wave circle at cx, cy */}
                <circle
                  cx={cx}
                  cy={cy}
                  r={lam2}
                  fill="none"
                  stroke="#10b981"
                  strokeWidth={1.5}
                  strokeDasharray="3 3"
                />
              </>
            )}

            {/* Incoming ray */}
            <line x1={inX} y1={inY} x2={cx} y2={cy} stroke="#0ea5e9" strokeWidth={3} />
            {/* Reflected ray (always partial, strong on total reflection) */}
            <line
              x1={cx}
              y1={cy}
              x2={reflX}
              y2={reflY}
              stroke={isTotalReflection ? '#f43f5e' : '#94a3b8'}
              strokeWidth={isTotalReflection ? 3 : 1.5}
              strokeDasharray={isTotalReflection ? undefined : '4 3'}
            />
            {/* Refracted ray */}
            {!isTotalReflection && (
              <line x1={cx} y1={cy} x2={outX} y2={outY} stroke="#6366f1" strokeWidth={3} />
            )}

            {/* Labels */}
            <text x={14} y={24} className="fill-slate-600 dark:fill-slate-300 text-xs font-semibold">
              Medium 1 (n₁ = {n1.toFixed(2)})
            </text>
            <text x={14} y={H - 14} className="fill-slate-600 dark:fill-slate-300 text-xs font-semibold">
              Medium 2 (n₂ = {n2.toFixed(2)})
            </text>
            <text x={cx + 6} y={26} className="fill-slate-400 text-[11px]">
              Lot
            </text>
            <text x={cx - 34} y={cy - 44} className="fill-sky-500 text-xs font-mono font-semibold">
              α = {alphaDeg}°
            </text>
            {isTotalReflection ? (
              <text x={cx + 22} y={cy - 44} className="fill-rose-500 text-xs font-semibold">
                Totalreflexion! (α' = {alphaDeg}°)
              </text>
            ) : (
              <text x={cx + 16} y={cy + 58} className="fill-indigo-500 text-xs font-mono font-semibold">
                β = {betaDeg.toFixed(2)}°
              </text>
            )}
          </svg>
        </div>

        <div className="lg:col-span-5 space-y-3">
          <div className="rounded-xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200/70 dark:border-slate-800 p-3.5 space-y-2">
            <div className="text-[11px] uppercase tracking-wider text-slate-500 font-medium">
              Snelliussches Brechungsgesetz
            </div>
            <Formula
              tex={`\\frac{\\sin\\alpha}{\\sin\\beta} = \\frac{c_1}{c_2} = \\frac{n_2}{n_1} = ${(n2 / n1).toFixed(2)}`}
              display
            />
            {isTotalReflection ? (
              <div className="rounded-lg bg-rose-500/10 border border-rose-500/30 p-2.5 text-xs text-rose-600 dark:text-rose-300">
                <strong>Totalreflexion!</strong> Weil α = {alphaDeg}° &gt; α_g = {critDeg?.toFixed(1)}°, tritt kein Strahl in Medium 2 ein.
              </div>
            ) : (
              <div className="text-xs space-y-1 text-slate-600 dark:text-slate-300">
                <div>
                  Brechungswinkel: <strong className="font-mono text-indigo-500">β = {betaDeg.toFixed(2)}°</strong>
                </div>
                <div>
                  Ablenk- / Knickwinkel |α − β|: <strong className="font-mono">{deviation.toFixed(2)}°</strong>
                </div>
                <div>
                  Wellenlängen-Verhältnis:{' '}
                  <strong className="font-mono">λ₂ / λ₁ = {(n1 / n2).toFixed(2)}</strong>
                </div>
              </div>
            )}
            {critDeg !== null && (
              <div className="text-xs text-amber-600 dark:text-amber-400 pt-1 border-t border-slate-200 dark:border-slate-800">
                Grenzwinkel der Totalreflexion: <strong className="font-mono">α_g = {critDeg.toFixed(1)}°</strong>
              </div>
            )}
          </div>

          <div className="space-y-3">
            <label className="block space-y-1">
              <div className="flex justify-between text-xs">
                <span>Einfallswinkel α (zum Lot)</span>
                <span className="font-mono font-semibold">{alphaDeg}°</span>
              </div>
              <input
                type="range"
                min={0}
                max={85}
                step={1}
                value={alphaDeg}
                onChange={(e) => setAlphaDeg(Number(e.target.value))}
                className="w-full"
              />
            </label>
            <div className="grid grid-cols-2 gap-3">
              <label className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span>Brechzahl n₁</span>
                  <span className="font-mono font-semibold">{n1.toFixed(2)}</span>
                </div>
                <input
                  type="range"
                  min={1.0}
                  max={2.42}
                  step={0.01}
                  value={n1}
                  onChange={(e) => setN1(Number(e.target.value))}
                  className="w-full"
                />
              </label>
              <label className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span>Brechzahl n₂</span>
                  <span className="font-mono font-semibold">{n2.toFixed(2)}</span>
                </div>
                <input
                  type="range"
                  min={1.0}
                  max={2.42}
                  step={0.01}
                  value={n2}
                  onChange={(e) => setN2(Number(e.target.value))}
                  className="w-full"
                />
              </label>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
