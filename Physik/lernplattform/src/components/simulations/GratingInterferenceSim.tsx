import React, { useState } from 'react';
import { Formula } from '../MathText';

function wavelengthToHex(nm: number): string {
  if (nm < 440) return '#7c3aed';
  if (nm < 490) return '#2563eb';
  if (nm < 520) return '#06b6d4';
  if (nm < 565) return '#22c55e';
  if (nm < 595) return '#eab308';
  if (nm < 625) return '#f97316';
  return '#ef4444';
}

export const GratingInterferenceSim: React.FC = () => {
  const [mode, setMode] = useState<'grating' | 'double_slit' | 'white'>('grating');
  const [lambdaNm, setLambdaNm] = useState(632.8); // HeNe-Laser (Abi 2011!)
  const [linesPerMm, setLinesPerMm] = useState(570); // Unterrichtsgitter 570 Striche/mm
  const [screenDistM, setScreenDistM] = useState(1.0); // E in m
  const [mediumN, setMediumN] = useState(1.0); // Luft 1.00 vs. Glycerin 1.42

  const gMeters = 1e-3 / linesPerMm; // m
  const gMicro = gMeters * 1e6;
  const lambdaMedNm = lambdaNm / mediumN;
  const lambdaMedM = lambdaMedNm * 1e-9;

  // Compute maxima orders k = -3..3
  const orders: { k: number; alphaDeg: number; exactCm: number; approxCm: number }[] = [];
  for (let k = -3; k <= 3; k++) {
    const sinA = (k * lambdaMedM) / gMeters;
    if (Math.abs(sinA) < 0.98) {
      const rad = Math.asin(sinA);
      const deg = (rad * 180) / Math.PI;
      const exactCm = screenDistM * Math.tan(rad) * 100;
      const approxCm = screenDistM * sinA * 100;
      orders.push({ k, alphaDeg: deg, exactCm, approxCm });
    }
  }

  const firstOrder = orders.find((o) => o.k === 1);
  const color = wavelengthToHex(lambdaNm);

  // SVG Layout
  const W = 560;
  const H = 250;
  const gratingX = 110;
  const screenX = 480;
  const midY = H / 2;
  const maxScreenCm = screenDistM * 100 * 1.1; // scale factor so screen shows +-110 cm at E=1m

  const cmToY = (cm: number) => midY - (cm / maxScreenCm) * 105;

  const whiteSpectrum = [410, 460, 510, 550, 590, 630, 680];

  return (
    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#121721] p-5 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h4 className="text-base font-semibold text-slate-900 dark:text-slate-100">
            Beugung & Interferenz am Optischen Gitter / Doppelspalt
          </h4>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Unterrichtsgitter (570 Striche/mm), weißes Licht (Gitterspektrum) und Medienwechsel (Luft → Glycerin wie im Hessen-Abi 2011 B2).
          </p>
        </div>
        <div className="inline-flex rounded-lg border border-slate-200 dark:border-slate-700 p-0.5 bg-slate-100 dark:bg-slate-900">
          {(
            [
              ['grating', 'Opt. Gitter'],
              ['double_slit', 'Doppelspalt'],
              ['white', 'Weißes Licht'],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setMode(id)}
              className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors ${
                mode === id
                  ? 'bg-indigo-600 text-white'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Live readout */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
        <div className="rounded-xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200/70 dark:border-slate-800 p-3">
          <div className="text-[11px] uppercase text-slate-500">Gitterkonstante g</div>
          <Formula
            tex={`g = \\frac{1\\,\\text{mm}}{${linesPerMm}} = ${gMicro.toFixed(2)}\\,\\mu\\text{m}`}
          />
        </div>
        <div className="rounded-xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200/70 dark:border-slate-800 p-3">
          <div className="text-[11px] uppercase text-slate-500">Wellenlänge im Medium</div>
          <Formula
            tex={`\\lambda_M = \\frac{\\lambda_L}{n} = \\frac{${lambdaNm.toFixed(0)}\\,\\text{nm}}{${mediumN.toFixed(2)}} = ${lambdaMedNm.toFixed(0)}\\,\\text{nm}`}
          />
        </div>
        <div className="rounded-xl bg-indigo-500/10 border border-indigo-500/25 p-3">
          <div className="text-[11px] uppercase text-indigo-600 dark:text-indigo-300">
            1. Maximum (exakt vs. Näherung)
          </div>
          {firstOrder ? (
            <div className="font-mono text-xs mt-0.5 space-y-0.5">
              <div>
                α₁ = <strong>{firstOrder.alphaDeg.toFixed(1)}°</strong> · A₁ (tan) ={' '}
                <strong>{firstOrder.exactCm.toFixed(1)} cm</strong>
              </div>
              <div className="text-slate-500 dark:text-slate-400">
                Kleinwinkelnäherung: {firstOrder.approxCm.toFixed(1)} cm (Abw.{' '}
                {(
                  (Math.abs(firstOrder.exactCm - firstOrder.approxCm) / firstOrder.exactCm) *
                  100
                ).toFixed(1)}
                %)
              </div>
            </div>
          ) : (
            <div className="text-rose-500 font-semibold mt-0.5">Kein 1. Maximum (λ &gt; g)</div>
          )}
        </div>
      </div>

      {/* SVG Visualization */}
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-[#0b0e14] p-2">
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto">
          {/* Medium background */}
          {mediumN > 1.01 && (
            <rect
              x={gratingX}
              y={10}
              width={screenX - gratingX}
              height={H - 20}
              fill="#38bdf8"
              fillOpacity={0.12}
            />
          )}

          {/* Laser beam */}
          <line
            x1={24}
            y1={midY}
            x2={gratingX}
            y2={midY}
            stroke={mode === 'white' ? '#f8fafc' : color}
            strokeWidth={4}
          />
          <rect x={10} y={midY - 12} width={22} height={24} rx={4} fill="#334155" />
          <text x={20} y={midY + 26} textAnchor="middle" className="fill-slate-400 text-[10px]">
            {mode === 'white' ? 'Lampe' : 'Laser'}
          </text>

          {/* Grating / Double slit */}
          <line x1={gratingX} y1={28} x2={gratingX} y2={H - 28} stroke="#94a3b8" strokeWidth={3} strokeDasharray={mode === 'double_slit' ? '14 8' : '4 3'} />
          <text x={gratingX} y={H - 10} textAnchor="middle" className="fill-slate-400 text-[10px]">
            {mode === 'double_slit' ? 'Doppelspalt' : `Gitter (${linesPerMm}/mm)`}
          </text>

          {/* Optical axis */}
          <line x1={gratingX} y1={midY} x2={screenX} y2={midY} stroke="#475569" strokeDasharray="4 4" />
          <text x={(gratingX + screenX) / 2} y={H - 10} textAnchor="middle" className="fill-slate-400 text-[10px]">
            Abstand E = {screenDistM.toFixed(2)} m {mediumN > 1.01 ? `(Medium n = ${mediumN.toFixed(2)})` : '(Luft)'}
          </text>

          {/* Rays & screen pattern */}
          {mode !== 'white' ? (
            <>
              {orders.map((o) => {
                const y = cmToY(o.exactCm);
                if (y < 14 || y > H - 14) return null;
                const opacity = o.k === 0 ? 1 : o.k === 1 || o.k === -1 ? 0.85 : 0.55;
                return (
                  <g key={o.k}>
                    <line
                      x1={gratingX}
                      y1={midY}
                      x2={screenX}
                      y2={y}
                      stroke={color}
                      strokeWidth={o.k === 0 ? 2.2 : 1.5}
                      strokeOpacity={opacity * 0.75}
                    />
                    <circle
                      cx={screenX + 8}
                      cy={y}
                      r={mode === 'double_slit' ? 6 : 3.5}
                      fill={color}
                      fillOpacity={opacity}
                    />
                    <text
                      x={screenX + 20}
                      y={y + 3}
                      className="fill-slate-300 text-[10px] font-mono"
                    >
                      k={o.k}
                    </text>
                  </g>
                );
              })}
            </>
          ) : (
            <>
              {/* 0th order white */}
              <line x1={gratingX} y1={midY} x2={screenX} y2={midY} stroke="#ffffff" strokeWidth={2.5} />
              <circle cx={screenX + 8} cy={midY} r={4.5} fill="#ffffff" />
              <text x={screenX + 20} y={midY + 3} className="fill-slate-200 text-[10px] font-mono">
                0. (weiß)
              </text>
              {/* 1st order rainbow spectrum (violet inside, red outside!) */}
              {whiteSpectrum.map((nm) => {
                const sinA = ((nm / mediumN) * 1e-9) / gMeters;
                if (sinA >= 0.95) return null;
                const cm = screenDistM * Math.tan(Math.asin(sinA)) * 100;
                const yTop = cmToY(cm);
                const yBot = cmToY(-cm);
                const col = wavelengthToHex(nm);
                return (
                  <g key={nm}>
                    {yTop > 14 && (
                      <>
                        <line x1={gratingX} y1={midY} x2={screenX} y2={yTop} stroke={col} strokeWidth={1.6} strokeOpacity={0.75} />
                        <rect x={screenX + 4} y={yTop - 3} width={10} height={6} rx={1} fill={col} />
                      </>
                    )}
                    {yBot < H - 14 && (
                      <>
                        <line x1={gratingX} y1={midY} x2={screenX} y2={yBot} stroke={col} strokeWidth={1.6} strokeOpacity={0.75} />
                        <rect x={screenX + 4} y={yBot - 3} width={10} height={6} rx={1} fill={col} />
                      </>
                    )}
                  </g>
                );
              })}
              <text x={screenX + 20} y={48} className="fill-rose-400 text-[9px]">Rot außen</text>
              <text x={screenX + 20} y={84} className="fill-violet-400 text-[9px]">Violett innen</text>
            </>
          )}

          {/* Screen line */}
          <line x1={screenX} y1={14} x2={screenX} y2={H - 22} stroke="#cbd5e1" strokeWidth={2.5} />
        </svg>
      </div>

      {/* Sliders & Presets */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <label className="space-y-1">
          <div className="flex justify-between text-xs">
            <span>Wellenlänge λ (Luft)</span>
            <span className="font-mono font-semibold" style={{ color }}>
              {lambdaNm.toFixed(0)} nm
            </span>
          </div>
          <input
            type="range"
            min={380}
            max={750}
            step={5}
            disabled={mode === 'white'}
            value={lambdaNm}
            onChange={(e) => setLambdaNm(Number(e.target.value))}
            className="w-full disabled:opacity-40"
          />
        </label>
        <label className="space-y-1">
          <div className="flex justify-between text-xs">
            <span>Striche pro mm</span>
            <span className="font-mono font-semibold">{linesPerMm} /mm</span>
          </div>
          <input
            type="range"
            min={100}
            max={1000}
            step={10}
            value={linesPerMm}
            onChange={(e) => setLinesPerMm(Number(e.target.value))}
            className="w-full"
          />
        </label>
        <label className="space-y-1">
          <div className="flex justify-between text-xs">
            <span>Schirmabstand E</span>
            <span className="font-mono font-semibold">{screenDistM.toFixed(2)} m</span>
          </div>
          <input
            type="range"
            min={0.1}
            max={3.0}
            step={0.1}
            value={screenDistM}
            onChange={(e) => setScreenDistM(Number(e.target.value))}
            className="w-full"
          />
        </label>
        <label className="space-y-1">
          <div className="flex justify-between text-xs">
            <span>Medium Brechzahl n</span>
            <span className="font-mono font-semibold">{mediumN.toFixed(2)}</span>
          </div>
          <input
            type="range"
            min={1.0}
            max={1.6}
            step={0.02}
            value={mediumN}
            onChange={(e) => setMediumN(Number(e.target.value))}
            className="w-full"
          />
        </label>
      </div>

      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => {
            setMode('grating');
            setLambdaNm(632.8);
            setLinesPerMm(570);
            setScreenDistM(0.1);
            setMediumN(1.0);
          }}
          className="px-2.5 py-1 text-xs rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-indigo-500/10"
        >
          Abi 2011: Quader Luft (n=1,00)
        </button>
        <button
          type="button"
          onClick={() => {
            setMode('grating');
            setLambdaNm(632.8);
            setLinesPerMm(570);
            setScreenDistM(0.1);
            setMediumN(1.42);
          }}
          className="px-2.5 py-1 text-xs rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-indigo-500/10"
        >
          Abi 2011: Quader Glycerin (n=1,42)
        </button>
        <button
          type="button"
          onClick={() => {
            setMode('grating');
            setLambdaNm(694);
            setLinesPerMm(100);
            setScreenDistM(2.5);
            setMediumN(1.0);
          }}
          className="px-2.5 py-1 text-xs rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-indigo-500/10"
        >
          LEIFI 1997: 1000/cm, 694 nm
        </button>
      </div>
    </div>
  );
};
