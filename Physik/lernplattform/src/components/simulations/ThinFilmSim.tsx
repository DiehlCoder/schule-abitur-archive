import React, { useState } from 'react';
import { Formula } from '../MathText';

type FilmPreset = 'soap' | 'antireflection' | 'step';

export const ThinFilmSim: React.FC = () => {
  const [preset, setPreset] = useState<FilmPreset>('soap');
  const [thicknessNm, setThicknessNm] = useState(150); // matches Seifenblase A2b!
  const [lambdaNm, setLambdaNm] = useState(400); // Violett
  const [nFilm, setNFilm] = useState(1.33);

  const phaseJumps = preset === 'soap' ? 1 : preset === 'antireflection' ? 2 : 0;
  const effectiveN = preset === 'step' ? 1.0 : nFilm;
  const lambdaMed = lambdaNm / effectiveN;
  const geomPath = 2 * thicknessNm;
  // Total optical path difference in units of lambdaMed
  const totalInLambda = geomPath / lambdaMed + (phaseJumps === 1 ? 0.5 : 0);
  const frac = ((totalInLambda % 1) + 1) % 1;
  const isDestructive = Math.abs(frac - 0.5) < 0.08;
  const isConstructive = frac < 0.08 || frac > 0.92;

  const isBlackZone = preset === 'soap' && thicknessNm < 20;

  // Perceived color hint for soap film
  const getSoapPerceived = () => {
    if (isBlackZone) return { label: 'Schwarze Zone (alle λ ausgelöscht!)', color: '#1e293b' };
    if (isDestructive && lambdaNm <= 440) return { label: 'Gelb (Komplementär zu Violett)', color: '#eab308' };
    if (isDestructive && lambdaNm <= 500) return { label: 'Orange (Komplementär zu Blau)', color: '#f97316' };
    if (isDestructive && lambdaNm <= 570) return { label: 'Magenta (Komplementär zu Grün)', color: '#ec4899' };
    if (isDestructive) return { label: 'Cyan (Komplementär zu Rot)', color: '#06b6d4' };
    return { label: 'Verstärkte Reflexion dieser Wellenlänge', color: '#6366f1' };
  };

  const perceived = getSoapPerceived();

  return (
    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#121721] p-5 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h4 className="text-base font-semibold text-slate-900 dark:text-slate-100">
            Phasensprung, Dünne Schichten & Reflexionsgitter
          </h4>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Vergleiche 1 Phasensprung (Seifenblase, <code className="font-mono">04_12_2026.jpeg</code>), 2 Phasensprünge (Entspiegelung, Abi 2011 Nr. 3.3) und 0 Phasensprünge (Stufengitter, <code className="font-mono">01_12_2026.jpeg</code>).
          </p>
        </div>
        <div className="inline-flex flex-wrap rounded-lg border border-slate-200 dark:border-slate-700 p-0.5 bg-slate-100 dark:bg-slate-900">
          <button
            type="button"
            onClick={() => {
              setPreset('soap');
              setNFilm(1.33);
              setLambdaNm(400);
              setThicknessNm(150);
            }}
            className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors ${
              preset === 'soap' ? 'bg-indigo-600 text-white' : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            Seifenblase (1 Sprung)
          </button>
          <button
            type="button"
            onClick={() => {
              setPreset('antireflection');
              setNFilm(1.2);
              setLambdaNm(633);
              setThicknessNm(132);
            }}
            className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors ${
              preset === 'antireflection' ? 'bg-indigo-600 text-white' : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            Entspiegelung (2 Sprünge)
          </button>
          <button
            type="button"
            onClick={() => {
              setPreset('step');
              setNFilm(1.0);
              setLambdaNm(600);
              setThicknessNm(150);
            }}
            className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors ${
              preset === 'step' ? 'bg-indigo-600 text-white' : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            Stufengitter (0 Sprünge)
          </button>
        </div>
      </div>

      {/* SVG Diagram */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
        <div className="lg:col-span-7 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0d1118] p-3">
          <svg viewBox="0 0 460 220" className="w-full h-auto">
            {/* Layer 1: Air */}
            <rect x={0} y={0} width={460} height={70} fill="#e2e8f0" fillOpacity={0.08} />
            <text x={14} y={20} className="fill-slate-400 text-[11px]">
              Luft (n = 1,00)
            </text>

            {/* Layer 2: Film or Step */}
            <rect
              x={0}
              y={70}
              width={460}
              height={75}
              fill={preset === 'step' ? '#64748b' : '#38bdf8'}
              fillOpacity={preset === 'step' ? 0.12 : 0.22}
            />
            <line x1={0} y1={70} x2={460} y2={70} stroke="#38bdf8" strokeWidth={2} />
            <line x1={0} y1={145} x2={460} y2={145} stroke="#6366f1" strokeWidth={2} />

            <text x={14} y={112} className="fill-sky-400 text-xs font-semibold">
              {preset === 'soap'
                ? `Seifenlamelle (n = ${nFilm.toFixed(2)}, d = ${thicknessNm} nm)`
                : preset === 'antireflection'
                ? `Beschichtung M (n = ${nFilm.toFixed(2)}, d = ${thicknessNm} nm)`
                : `Stufenhöhe d = ${thicknessNm} nm (Luft)`}
            </text>

            {/* Layer 3 */}
            <rect
              x={0}
              y={145}
              width={460}
              height={75}
              fill={preset === 'antireflection' ? '#6366f1' : '#e2e8f0'}
              fillOpacity={preset === 'antireflection' ? 0.28 : 0.06}
            />
            <text x={14} y={184} className="fill-slate-400 text-[11px]">
              {preset === 'soap'
                ? 'Luft (n = 1,00) → loses Ende'
                : preset === 'antireflection'
                ? 'Glycerin / Glas (n = 1,42 > n_M) → festes Ende'
                : 'Reflektierende Oberfläche (CD)'}
            </text>

            {/* Incoming ray */}
            <line x1={180} y1={10} x2={220} y2={70} stroke="#f59e0b" strokeWidth={2.5} />
            {/* Reflected ray 1 */}
            <line x1={220} y1={70} x2={260} y2={10} stroke="#0ea5e9" strokeWidth={2.5} />
            {/* Ray into film & reflected at bottom */}
            <line x1={220} y1={70} x2={250} y2={145} stroke="#f59e0b" strokeWidth={2} strokeDasharray="4 2" />
            <line x1={250} y1={145} x2={280} y2={70} stroke="#8b5cf6" strokeWidth={2.2} />
            <line x1={280} y1={70} x2={320} y2={10} stroke="#8b5cf6" strokeWidth={2.5} />

            {/* Phase jump markers */}
            <circle cx={220} cy={70} r={5} fill={phaseJumps >= 1 ? '#f43f5e' : '#10b981'} />
            <text x={230} y={64} className="fill-rose-400 text-[10px] font-semibold">
              {phaseJumps >= 1 ? 'Phasensprung π (λ/2)' : 'kein relativer Sprung'}
            </text>
            <circle cx={250} cy={145} r={5} fill={phaseJumps === 2 ? '#f43f5e' : '#10b981'} />
            <text x={260} y={160} className="fill-slate-300 text-[10px] font-semibold">
              {phaseJumps === 2 ? 'auch Phasensprung π!' : 'kein Phasensprung'}
            </text>
          </svg>
        </div>

        <div className="lg:col-span-5 space-y-3">
          <div className="rounded-xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200/70 dark:border-slate-800 p-3.5 space-y-2 text-xs">
            <div className="text-[11px] uppercase tracking-wider text-slate-500 font-medium">
              Auslöschungsbedingung ({preset === 'soap' ? '1 Sprung' : preset === 'antireflection' ? '2 Sprünge' : '0 Sprünge'})
            </div>
            <Formula
              tex={
                preset === 'soap'
                  ? `2 \\cdot d = k \\cdot \\frac{\\lambda}{n}`
                  : preset === 'antireflection'
                  ? `2 \\cdot d = \\left(k + \\tfrac{1}{2}\\right) \\cdot \\frac{\\lambda}{n_M} \\;\\Rightarrow\\; d_{\\min} = \\frac{\\lambda}{4 n_M}`
                  : `2 \\cdot d = \\frac{k}{2} \\cdot \\lambda \\quad (k \\text{ ungerade})`
              }
              display
            />
            <div className="space-y-1 text-slate-600 dark:text-slate-300">
              <div>
                Geometrischer Umweg <strong className="font-mono">2d = {geomPath} nm</strong> (λ_M ={' '}
                <strong className="font-mono">{lambdaMed.toFixed(0)} nm</strong>)
              </div>
              <div>
                Gesamt-Phasenunterschied:{' '}
                <strong className="font-mono">{totalInLambda.toFixed(2)} · λ_M</strong>
              </div>
            </div>

            <div
              className={`rounded-lg p-2.5 border font-semibold ${
                isDestructive || isBlackZone
                  ? 'bg-rose-500/10 border-rose-500/30 text-rose-600 dark:text-rose-300'
                  : isConstructive
                  ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-600 dark:text-emerald-300'
                  : 'bg-slate-500/10 border-slate-500/20 text-slate-600 dark:text-slate-300'
              }`}
            >
              {isBlackZone
                ? 'Destruktiv (k = 0): Schwarze Zone!'
                : isDestructive
                ? 'Destruktive Interferenz → Auslöschung!'
                : isConstructive
                ? 'Konstruktive Interferenz → Verstärkung!'
                : 'Teilweise Interferenz'}
            </div>

            {preset === 'soap' && (
              <div className="flex items-center gap-2 pt-1">
                <span
                  className="w-4 h-4 rounded-full border border-slate-400 shrink-0"
                  style={{ backgroundColor: perceived.color }}
                />
                <span className="text-slate-700 dark:text-slate-200">{perceived.label}</span>
              </div>
            )}
          </div>

          <div className="space-y-2.5">
            <label className="block space-y-1">
              <div className="flex justify-between text-xs">
                <span>Schichtdicke / Stufenhöhe d</span>
                <span className="font-mono font-semibold">{thicknessNm} nm</span>
              </div>
              <input
                type="range"
                min={0}
                max={450}
                step={2}
                value={thicknessNm}
                onChange={(e) => setThicknessNm(Number(e.target.value))}
                className="w-full"
              />
            </label>
            <label className="block space-y-1">
              <div className="flex justify-between text-xs">
                <span>Wellenlänge λ (Luft)</span>
                <span className="font-mono font-semibold">{lambdaNm} nm</span>
              </div>
              <input
                type="range"
                min={380}
                max={720}
                step={5}
                value={lambdaNm}
                onChange={(e) => setLambdaNm(Number(e.target.value))}
                className="w-full"
              />
            </label>
          </div>
        </div>
      </div>
    </div>
  );
};
