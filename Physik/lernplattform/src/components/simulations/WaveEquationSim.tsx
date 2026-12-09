import React, { useEffect, useState } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { Formula } from '../MathText';

export const WaveEquationSim: React.FC = () => {
  const [amplitude, setAmplitude] = useState(5); // cm
  const [wavelength, setWavelength] = useState(40); // cm
  const [period, setPeriod] = useState(10); // s
  const [probeX, setProbeX] = useState(10); // cm
  const [time, setTime] = useState(15); // s (matches Unterrichtsbeispiel!)
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!playing) return;
    let rafId: number;
    let last = performance.now();
    const step = (now: number) => {
      const dt = (now - last) / 1000;
      last = now;
      setTime((prev) => (prev + dt * 2.5) % 24);
      rafId = requestAnimationFrame(step);
    };
    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [playing]);

  const speed = wavelength / period; // cm/s
  const phase = 2 * Math.PI * (time / period - probeX / wavelength);
  const currentA = amplitude * Math.sin(phase);

  // SVG x-A plot (Foto at t)
  const W = 440;
  const H = 180;
  const padL = 42;
  const padR = 16;
  const maxX = 100; // cm
  const midY = H / 2;
  const scaleY = 62 / 8; // max amplitude 8 cm

  const xPoints: string[] = [];
  for (let i = 0; i <= 160; i++) {
    const xVal = (i / 160) * maxX;
    const yVal = amplitude * Math.sin(2 * Math.PI * (time / period - xVal / wavelength));
    const px = padL + (xVal / maxX) * (W - padL - padR);
    const py = midY - yVal * scaleY;
    xPoints.push(`${px.toFixed(1)},${py.toFixed(1)}`);
  }
  const probePx = padL + (probeX / maxX) * (W - padL - padR);
  const probePy = midY - currentA * scaleY;

  // SVG t-A plot (Video at probeX)
  const maxT = 24; // s
  const tPoints: string[] = [];
  for (let i = 0; i <= 160; i++) {
    const tVal = (i / 160) * maxT;
    const yVal = amplitude * Math.sin(2 * Math.PI * (tVal / period - probeX / wavelength));
    const px = padL + (tVal / maxT) * (W - padL - padR);
    const py = midY - yVal * scaleY;
    tPoints.push(`${px.toFixed(1)},${py.toFixed(1)}`);
  }
  const timePx = padL + ((time % maxT) / maxT) * (W - padL - padR);
  const timePy = midY - currentA * scaleY;

  return (
    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#121721] p-5 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h4 className="text-base font-semibold text-slate-900 dark:text-slate-100">
            Interaktive Wellengleichung: x-A-Foto vs. t-A-Video
          </h4>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Standardwerte entsprechen dem Unterrichtsbeispiel aus <code className="font-mono">Wellengleichung.jpeg</code> (A₀ = 5 cm, λ = 40 cm, T = 10 s, x = 10 cm, t = 15 s).
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-indigo-600 hover:bg-indigo-500 text-white transition-colors"
          >
            {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {playing ? 'Pause' : 'Animation'}
          </button>
          <button
            type="button"
            onClick={() => {
              setPlaying(false);
              setAmplitude(5);
              setWavelength(40);
              setPeriod(10);
              setProbeX(10);
              setTime(15);
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Unterrichtsbeispiel
          </button>
        </div>
      </div>

      {/* Live formula readout */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        <div className="rounded-xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200/70 dark:border-slate-800 p-3">
          <div className="text-[11px] uppercase tracking-wider text-slate-500 font-medium">Wellengleichung</div>
          <Formula
            tex={`A(x,t) = A_0 \\cdot \\sin\\!\\left[2\\pi\\left(\\frac{t}{T} - \\frac{x}{\\lambda}\\right)\\right]`}
            className="text-sm"
          />
        </div>
        <div className="rounded-xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200/70 dark:border-slate-800 p-3">
          <div className="text-[11px] uppercase tracking-wider text-slate-500 font-medium">Ausbreitungsgeschwindigkeit</div>
          <Formula
            tex={`c = \\frac{\\lambda}{T} = \\frac{${wavelength}\\,\\text{cm}}{${period}\\,\\text{s}} = ${speed.toFixed(2)}\\,\\frac{\\text{cm}}{\\text{s}}`}
            className="text-sm"
          />
        </div>
        <div className="rounded-xl bg-indigo-500/10 border border-indigo-500/25 p-3">
          <div className="text-[11px] uppercase tracking-wider text-indigo-600 dark:text-indigo-300 font-medium">
            Momentane Auslenkung (RAD)
          </div>
          <Formula
            tex={`A(${probeX}\\,\\text{cm},\\,${time.toFixed(1)}\\,\\text{s}) = ${currentA.toFixed(2)}\\,\\text{cm}`}
            className="text-sm text-indigo-700 dark:text-indigo-200"
          />
        </div>
      </div>

      {/* Dual diagrams */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#0d1118] p-3">
          <div className="flex items-center justify-between text-xs mb-1.5">
            <span className="font-semibold text-slate-800 dark:text-slate-200">
              x-A-Diagramm („Foto“ bei t = {time.toFixed(1)} s)
            </span>
            <span className="text-indigo-500 font-mono">λ = {wavelength} cm</span>
          </div>
          <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto">
            <line x1={padL} y1={midY} x2={W - padR} y2={midY} stroke="currentColor" strokeOpacity={0.25} />
            <line x1={padL} y1={16} x2={padL} y2={H - 18} stroke="currentColor" strokeOpacity={0.25} />
            {/* Wavelength indicator */}
            <line
              x1={padL}
              y1={24}
              x2={padL + (wavelength / maxX) * (W - padL - padR)}
              y2={24}
              stroke="#10b981"
              strokeWidth={2}
              strokeDasharray="4 3"
            />
            <text
              x={padL + ((wavelength / maxX) * (W - padL - padR)) / 2}
              y={18}
              textAnchor="middle"
              className="fill-emerald-500 text-[10px] font-mono"
            >
              λ = {wavelength} cm
            </text>
            <polyline fill="none" stroke="#6366f1" strokeWidth={2.5} points={xPoints.join(' ')} />
            {/* Probe marker */}
            <line x1={probePx} y1={midY} x2={probePx} y2={probePy} stroke="#f43f5e" strokeWidth={2} />
            <circle cx={probePx} cy={probePy} r={5} fill="#f43f5e" />
            <text x={W - padR} y={midY + 14} textAnchor="end" className="fill-slate-400 text-[10px]">
              x (cm)
            </text>
            <text x={padL - 6} y={24} textAnchor="end" className="fill-slate-400 text-[10px]">
              A
            </text>
            {[0, 20, 40, 60, 80, 100].map((v) => {
              const px = padL + (v / maxX) * (W - padL - padR);
              return (
                <text key={v} x={px} y={H - 4} textAnchor="middle" className="fill-slate-400 text-[9px] font-mono">
                  {v}
                </text>
              );
            })}
          </svg>
        </div>

        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#0d1118] p-3">
          <div className="flex items-center justify-between text-xs mb-1.5">
            <span className="font-semibold text-slate-800 dark:text-slate-200">
              t-A-Diagramm („Video“ am Ort x = {probeX} cm)
            </span>
            <span className="text-sky-500 font-mono">T = {period} s</span>
          </div>
          <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto">
            <line x1={padL} y1={midY} x2={W - padR} y2={midY} stroke="currentColor" strokeOpacity={0.25} />
            <line x1={padL} y1={16} x2={padL} y2={H - 18} stroke="currentColor" strokeOpacity={0.25} />
            <line
              x1={padL}
              y1={24}
              x2={padL + (period / maxT) * (W - padL - padR)}
              y2={24}
              stroke="#0ea5e9"
              strokeWidth={2}
              strokeDasharray="4 3"
            />
            <text
              x={padL + ((period / maxT) * (W - padL - padR)) / 2}
              y={18}
              textAnchor="middle"
              className="fill-sky-500 text-[10px] font-mono"
            >
              T = {period} s
            </text>
            <polyline fill="none" stroke="#0ea5e9" strokeWidth={2.5} points={tPoints.join(' ')} />
            <line x1={timePx} y1={midY} x2={timePx} y2={timePy} stroke="#f43f5e" strokeWidth={2} />
            <circle cx={timePx} cy={timePy} r={5} fill="#f43f5e" />
            <text x={W - padR} y={midY + 14} textAnchor="end" className="fill-slate-400 text-[10px]">
              t (s)
            </text>
            <text x={padL - 6} y={24} textAnchor="end" className="fill-slate-400 text-[10px]">
              A
            </text>
            {[0, 4, 8, 12, 16, 20, 24].map((v) => {
              const px = padL + (v / maxT) * (W - padL - padR);
              return (
                <text key={v} x={px} y={H - 4} textAnchor="middle" className="fill-slate-400 text-[9px] font-mono">
                  {v}
                </text>
              );
            })}
          </svg>
        </div>
      </div>

      {/* Sliders */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 pt-1">
        <label className="space-y-1">
          <div className="flex justify-between text-xs">
            <span className="text-slate-600 dark:text-slate-300">Amplitude A₀</span>
            <span className="font-mono font-semibold">{amplitude} cm</span>
          </div>
          <input
            type="range"
            min={1}
            max={8}
            step={0.5}
            value={amplitude}
            onChange={(e) => setAmplitude(Number(e.target.value))}
            className="w-full"
          />
        </label>
        <label className="space-y-1">
          <div className="flex justify-between text-xs">
            <span className="text-slate-600 dark:text-slate-300">Wellenlänge λ</span>
            <span className="font-mono font-semibold">{wavelength} cm</span>
          </div>
          <input
            type="range"
            min={10}
            max={80}
            step={2}
            value={wavelength}
            onChange={(e) => setWavelength(Number(e.target.value))}
            className="w-full"
          />
        </label>
        <label className="space-y-1">
          <div className="flex justify-between text-xs">
            <span className="text-slate-600 dark:text-slate-300">Periodendauer T</span>
            <span className="font-mono font-semibold">{period} s</span>
          </div>
          <input
            type="range"
            min={2}
            max={16}
            step={1}
            value={period}
            onChange={(e) => setPeriod(Number(e.target.value))}
            className="w-full"
          />
        </label>
        <label className="space-y-1">
          <div className="flex justify-between text-xs">
            <span className="text-rose-500 font-medium">Messort x</span>
            <span className="font-mono font-semibold">{probeX} cm</span>
          </div>
          <input
            type="range"
            min={0}
            max={100}
            step={1}
            value={probeX}
            onChange={(e) => setProbeX(Number(e.target.value))}
            className="w-full"
          />
        </label>
        <label className="space-y-1">
          <div className="flex justify-between text-xs">
            <span className="text-rose-500 font-medium">Zeitpunkt t</span>
            <span className="font-mono font-semibold">{time.toFixed(1)} s</span>
          </div>
          <input
            type="range"
            min={0}
            max={24}
            step={0.5}
            value={time}
            onChange={(e) => {
              setPlaying(false);
              setTime(Number(e.target.value));
            }}
            className="w-full"
          />
        </label>
      </div>
    </div>
  );
};
