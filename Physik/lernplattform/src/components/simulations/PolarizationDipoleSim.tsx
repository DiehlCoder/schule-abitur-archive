import React, { useEffect, useState } from 'react';
import { Play, Pause } from 'lucide-react';
import { Formula } from '../MathText';

export const PolarizationDipoleSim: React.FC = () => {
  const [tab, setTab] = useState<'polarisation' | 'dipol'>('polarisation');
  const [angleDeg, setAngleDeg] = useState(45);
  const [phase, setPhase] = useState(0);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    if (!playing || tab !== 'dipol') return;
    let raf: number;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = (now - last) / 1000;
      last = now;
      setPhase((p) => (p + dt * 2.2) % (2 * Math.PI));
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [playing, tab]);

  const rad = (angleDeg * Math.PI) / 180;
  const transmission = Math.cos(rad) ** 2; // Malus (IQB S. 36)

  // Dipole oscillation state
  const eAmp = Math.sin(phase); // +1 top positive, -1 bottom positive
  const iAmp = Math.cos(phase); // current max when E=0

  return (
    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#121721] p-5 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h4 className="text-base font-semibold text-slate-900 dark:text-slate-100">
            Polarisation & Hertzscher Dipol (Q3.1)
          </h4>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Beleg für Transversalwellen (<code className="font-mono">Polarisiertes Licht.jpeg</code>) und stehende Welle am Dipol (<code className="font-mono">Hertzscher Dipol.jpeg</code>).
          </p>
        </div>
        <div className="inline-flex rounded-lg border border-slate-200 dark:border-slate-700 p-0.5 bg-slate-100 dark:bg-slate-900">
          <button
            type="button"
            onClick={() => setTab('polarisation')}
            className={`px-3 py-1 text-xs font-medium rounded-md transition-colors ${
              tab === 'polarisation' ? 'bg-indigo-600 text-white' : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            2 Polfilter
          </button>
          <button
            type="button"
            onClick={() => setTab('dipol')}
            className={`px-3 py-1 text-xs font-medium rounded-md transition-colors ${
              tab === 'dipol' ? 'bg-indigo-600 text-white' : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            Hertzscher Dipol
          </button>
        </div>
      </div>

      {tab === 'polarisation' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
          <div className="lg:col-span-7 rounded-xl border border-slate-200 dark:border-slate-800 bg-[#0b0e14] p-3">
            <svg viewBox="0 0 500 200" className="w-full h-auto">
              {/* Unpolarized light */}
              <line x1={25} y1={100} x2={150} y2={100} stroke="#f8fafc" strokeWidth={2} />
              {[0, 45, 90, 135].map((a) => {
                const r = (a * Math.PI) / 180;
                return (
                  <line
                    key={a}
                    x1={80 - 20 * Math.cos(r)}
                    y1={100 - 20 * Math.sin(r)}
                    x2={80 + 20 * Math.cos(r)}
                    y2={100 + 20 * Math.sin(r)}
                    stroke="#f59e0b"
                    strokeWidth={1.6}
                  />
                );
              })}
              <text x={80} y={145} textAnchor="middle" className="fill-slate-400 text-[10px]">
                Unpolarisiert
              </text>

              {/* Filter 1 (vertical) */}
              <rect x={150} y={40} width={16} height={120} rx={3} fill="#334155" stroke="#64748b" />
              <line x1={158} y1={52} x2={158} y2={148} stroke="#38bdf8" strokeWidth={2.5} />
              <text x={158} y={176} textAnchor="middle" className="fill-sky-400 text-[10px]">
                Polfilter 1 (0°)
              </text>

              {/* Linearly polarized wave */}
              <line x1={166} y1={100} x2={310} y2={100} stroke="#38bdf8" strokeWidth={2} />
              {[195, 225, 255, 285].map((x) => (
                <line key={x} x1={x} y1={72} x2={x} y2={128} stroke="#38bdf8" strokeWidth={1.8} />
              ))}
              <text x={238} y={148} textAnchor="middle" className="fill-sky-300 text-[10px]">
                Linear polarisiert
              </text>

              {/* Filter 2 (rotated) */}
              <rect x={310} y={40} width={16} height={120} rx={3} fill="#334155" stroke="#64748b" />
              <g transform={`rotate(${angleDeg} 318 100)`}>
                <line x1={318} y1={65} x2={318} y2={135} stroke="#a855f7" strokeWidth={2.5} />
              </g>
              <text x={318} y={176} textAnchor="middle" className="fill-purple-400 text-[10px]">
                Polfilter 2 ({angleDeg}°)
              </text>

              {/* Output beam + screen */}
              <line
                x1={326}
                y1={100}
                x2={445}
                y2={100}
                stroke="#a855f7"
                strokeWidth={Math.max(0.5, 4 * transmission)}
                strokeOpacity={Math.max(0.08, transmission)}
              />
              <circle
                cx={462}
                cy={100}
                r={26}
                fill="#ffffff"
                fillOpacity={transmission}
                stroke="#475569"
                strokeWidth={2}
              />
              <text x={462} y={145} textAnchor="middle" className="fill-slate-300 text-[10px] font-mono">
                {(transmission * 100).toFixed(0)} %
              </text>
            </svg>
          </div>

          <div className="lg:col-span-5 space-y-3">
            <div className="rounded-xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200/70 dark:border-slate-800 p-3.5 text-xs space-y-2">
              <div className="text-[11px] uppercase text-slate-500 font-medium">
                Durchgelassene Intensität (IQB S. 36)
              </div>
              <Formula tex={`\\frac{I}{I_0} = \\cos^2(${angleDeg}^\\circ) = ${transmission.toFixed(2)}`} display />
              <p className="text-slate-600 dark:text-slate-300">
                {angleDeg === 0 || angleDeg === 180
                  ? 'Parallele Polfilter: Maximale Helligkeit (100 % des linear polarisierten Lichts).'
                  : angleDeg === 90
                  ? 'Gekreuzte Polfilter (90°): Vollständige Auslöschung (dunkel/schwarz) → Beleg für Transversalwelle!'
                  : 'Schräg gestellte Polfilter: Nur die Komponente entlang der Durchlassrichtung passiert.'}
              </p>
            </div>
            <label className="block space-y-1">
              <div className="flex justify-between text-xs">
                <span>Drehwinkel φ zwischen Polfilter 1 & 2</span>
                <span className="font-mono font-semibold">{angleDeg}°</span>
              </div>
              <input
                type="range"
                min={0}
                max={180}
                step={5}
                value={angleDeg}
                onChange={(e) => setAngleDeg(Number(e.target.value))}
                className="w-full"
              />
            </label>
            <div className="flex gap-2">
              {[0, 45, 90].map((v) => (
                <button
                  key={v}
                  type="button"
                  onClick={() => setAngleDeg(v)}
                  className="px-2.5 py-1 text-xs font-mono rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-indigo-500/10"
                >
                  {v}° {v === 0 ? '(parallel)' : v === 90 ? '(gekreuzt)' : ''}
                </button>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="text-xs text-slate-500 dark:text-slate-400">
              Stehende Welle am Stab (<Formula tex="l = \lambda/2" />): Spannung U hat Bäuche an den Enden, Strom I hat Bauch in der Mitte.
            </div>
            <button
              type="button"
              onClick={() => setPlaying((p) => !p)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-indigo-600 hover:bg-indigo-500 text-white"
            >
              {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              {playing ? 'Pause' : 'Start'}
            </button>
          </div>
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-[#0b0e14] p-3">
            <svg viewBox="0 0 540 210" className="w-full h-auto">
              {/* Dipole rod */}
              <rect x={85} y={35} width={10} height={140} rx={4} fill="#94a3b8" />
              <text x={90} y={24} textAnchor="middle" className="fill-rose-400 text-sm font-bold">
                {eAmp > 0.15 ? '+' : eAmp < -0.15 ? '−' : '0'}
              </text>
              <text x={90} y={194} textAnchor="middle" className="fill-sky-400 text-sm font-bold">
                {eAmp > 0.15 ? '−' : eAmp < -0.15 ? '+' : '0'}
              </text>
              <text x={35} y={108} textAnchor="middle" className="fill-slate-400 text-[10px]">
                l = λ/2
              </text>

              {/* Current arrow in middle */}
              {Math.abs(iAmp) > 0.15 && (
                <text x={115} y={109} className="fill-emerald-400 text-xs font-mono">
                  I {iAmp > 0 ? '↑' : '↓'} (B-Ringfeld)
                </text>
              )}

              {/* Radiated transverse EM wave */}
              <line x1={180} y1={105} x2={520} y2={105} stroke="#475569" strokeDasharray="4 4" />
              <polyline
                fill="none"
                stroke="#f43f5e"
                strokeWidth={2.5}
                points={Array.from({ length: 120 }, (_, idx) => {
                  const x = 180 + (idx / 119) * 330;
                  const y = 105 - 55 * Math.sin(phase - idx * 0.12);
                  return `${x.toFixed(1)},${y.toFixed(1)}`;
                }).join(' ')}
              />
              <polyline
                fill="none"
                stroke="#10b981"
                strokeWidth={1.8}
                strokeDasharray="4 3"
                points={Array.from({ length: 120 }, (_, idx) => {
                  const x = 180 + (idx / 119) * 330;
                  const y = 105 - 24 * Math.sin(phase - idx * 0.12);
                  return `${x.toFixed(1)},${y.toFixed(1)}`;
                }).join(' ')}
              />
              <text x={350} y={28} textAnchor="middle" className="fill-rose-400 text-[11px] font-semibold">
                E-Feld (vertikal, linear polarisiert) ⊥ Ausbreitung c
              </text>
              <text x={350} y={192} textAnchor="middle" className="fill-emerald-400 text-[11px]">
                B-Feld (horizontal, senkrecht zu E) · λ = 2 · l
              </text>
            </svg>
          </div>
        </div>
      )}
    </div>
  );
};
