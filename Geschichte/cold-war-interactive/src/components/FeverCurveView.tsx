import React, { useState } from 'react';
import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from 'recharts';
import { AlertTriangle, ArrowRight, Eye, EyeOff, Info } from 'lucide-react';
import { FEVER_CURVE_DATA } from '../data/feverCurve';
import { FeverPoint } from '../types';
import { InternalLink } from './InternalLink';

interface FeverCurveViewProps {
  onOpenEvent: (eventId: string) => void;
}

export const FeverCurveView: React.FC<FeverCurveViewProps> = ({ onOpenEvent }) => {
  const [showOriginal, setShowOriginal] = useState(true);
  const [showImproved, setShowImproved] = useState(true);
  const [selectedPoint, setSelectedPoint] = useState<FeverPoint>(FEVER_CURVE_DATA[7]); // Kubakrise default
  const [showPosterPhoto, setShowPosterPhoto] = useState(false);

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-rose-700">
            Dein Plakat im Vergleich · 1945–1991
          </span>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
            Interaktive Fieberkurve des Kalten Krieges
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Vergleiche deine ursprüngliche Fieberkurve (11 Stationen) mit der erweiterten Version
            (16 Stationen) und klicke beliebige Stationen an, um Begründungen & Prüfungsargumente zu sehen.
          </p>
        </div>
        <button
          onClick={() => setShowPosterPhoto(!showPosterPhoto)}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-slate-300 hover:bg-slate-50 text-sm font-semibold text-slate-800 transition shrink-0 cursor-pointer"
        >
          {showPosterPhoto ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          {showPosterPhoto ? 'Original-Plakat ausblenden' : 'Mein Original-Plakat zeigen'}
        </button>
      </div>

      {/* Didactic disclaimer */}
      <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-xs sm:text-sm text-amber-950 flex items-start gap-2.5">
        <Info className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
        <span>
          <strong>Methodischer Hinweis:</strong> Die Werte von <strong>-10° (Kooperation & Abrüstung)</strong> bis{' '}
          <strong>+10° (Akute Kriegsgefahr)</strong> sind eine <strong>didaktische historische Einordnung</strong> und
          kein objektiv messbarer physikalischer Wert – genau das solltest du im Prüfungsgespräch auch so benennen!
        </span>
      </div>

      {showPosterPhoto && (
        <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs">
          <p className="text-xs font-bold uppercase text-slate-500 mb-2">
            Dein handschriftliches Original-Plakat (Fieberkurve_Plakat.jpeg)
          </p>
          <img
            src="/images/fieberkurve-plakat.jpeg"
            alt="Originales Fieberkurven-Plakat des Schülers"
            className="w-full max-h-[480px] object-contain rounded-xl border border-slate-200 bg-slate-100"
          />
        </div>
      )}

      {/* Chart Card */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setShowOriginal(!showOriginal)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition cursor-pointer ${
                showOriginal
                  ? 'bg-slate-800 text-white border-slate-800'
                  : 'bg-slate-100 text-slate-600 border-slate-200'
              }`}
            >
              {showOriginal ? '✓ ' : ''}Meine Original-Kurve (11 Punkte)
            </button>
            <button
              onClick={() => setShowImproved(!showImproved)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition cursor-pointer ${
                showImproved
                  ? 'bg-rose-600 text-white border-rose-600'
                  : 'bg-rose-50 text-rose-800 border-rose-200'
              }`}
            >
              {showImproved ? '✓ ' : ''}Verbesserte Kurve (+5 Ergänzungen)
            </button>
          </div>
          <span className="text-xs text-slate-500">Klicke unten auf eine Station für Details</span>
        </div>

        <div className="w-full h-[340px]">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart
              data={FEVER_CURVE_DATA}
              margin={{ top: 15, right: 20, left: 0, bottom: 25 }}
              onClick={(state) => {
                if (state && state.activePayload && state.activePayload.length > 0) {
                  setSelectedPoint(state.activePayload[0].payload as FeverPoint);
                }
              }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis
                dataKey="year"
                tick={{ fontSize: 11, fill: '#334155' }}
                angle={-25}
                textAnchor="end"
                height={55}
              />
              <YAxis
                domain={[-10, 10]}
                ticks={[-10, -5, 0, 5, 10]}
                tickFormatter={(v) => (v > 0 ? `+${v}°` : `${v}°`)}
                tick={{ fontSize: 11, fill: '#334155' }}
              />
              <Tooltip
                formatter={(value: unknown, name: string) => {
                  if (value === null || value === undefined) return ['Nicht im Original', name];
                  const num = Number(value);
                  return [num > 0 ? `+${num}°` : `${num}°`, name];
                }}
                labelFormatter={(label, payload) => {
                  const pt = payload?.[0]?.payload as FeverPoint | undefined;
                  return pt ? `${pt.year}: ${pt.label}` : String(label);
                }}
              />
              <Legend verticalAlign="top" height={32} />
              <ReferenceLine y={0} stroke="#64748b" strokeDasharray="4 4" />
              {showOriginal && (
                <Line
                  type="monotone"
                  dataKey="originalTemp"
                  name="Meine Original-Kurve"
                  stroke="#1e293b"
                  strokeWidth={2.5}
                  strokeDasharray="5 5"
                  connectNulls
                  dot={{ r: 5, fill: '#1e293b' }}
                  activeDot={{ r: 8 }}
                />
              )}
              {showImproved && (
                <Line
                  type="monotone"
                  dataKey="improvedTemp"
                  name="Verbesserte Kurve"
                  stroke="#dc2626"
                  strokeWidth={3}
                  dot={{ r: 5, fill: '#dc2626' }}
                  activeDot={{ r: 8 }}
                />
              )}
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Clickable Station Chips */}
        <div className="flex flex-wrap gap-1.5 pt-2 border-t border-slate-100">
          {FEVER_CURVE_DATA.map((pt) => {
            const active = selectedPoint.id === pt.id;
            return (
              <button
                key={pt.id}
                onClick={() => setSelectedPoint(pt)}
                className={`px-2.5 py-1 rounded-lg text-xs font-semibold border transition cursor-pointer ${
                  active
                    ? 'bg-[#0f2544] text-white border-[#0f2544]'
                    : pt.status === 'Ergänzung'
                    ? 'bg-amber-50 text-amber-900 border-amber-200 hover:bg-amber-100'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                {pt.year} · {pt.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected Station Detail Box */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-xs space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-1">
              <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-[#0f2544] text-white">
                {selectedPoint.year}
              </span>
              <span
                className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${
                  selectedPoint.status === 'Bestand'
                    ? 'bg-emerald-100 text-emerald-900'
                    : selectedPoint.status === 'Korrektur/Präzisierung'
                    ? 'bg-blue-100 text-blue-900'
                    : 'bg-amber-100 text-amber-900'
                }`}
              >
                {selectedPoint.status}
              </span>
              <span className="text-xs font-semibold text-slate-500">
                Phase: {selectedPoint.phaseLabel}
              </span>
            </div>
            <h2 className="text-xl font-bold text-slate-900">{selectedPoint.label}</h2>
          </div>
          <div className="flex items-center gap-3">
            <div className="text-right">
              <span className="text-[11px] uppercase text-slate-500 block">Empfohlener Wert</span>
              <span
                className={`text-2xl font-extrabold ${
                  selectedPoint.improvedTemp >= 6
                    ? 'text-red-600'
                    : selectedPoint.improvedTemp > 0
                    ? 'text-amber-600'
                    : 'text-teal-600'
                }`}
              >
                {selectedPoint.improvedTemp > 0
                  ? `+${selectedPoint.improvedTemp}°`
                  : `${selectedPoint.improvedTemp}°`}
              </span>
            </div>
          </div>
        </div>

        <p className="text-sm text-slate-800 leading-relaxed bg-slate-50 p-4 rounded-xl border border-slate-200">
          <strong>Warum steigt / sinkt die Kurve hier?</strong> {selectedPoint.whyUpOrDown}
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {selectedPoint.originalNote && (
            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-700">
              <strong className="text-slate-900 block mb-1">Auf deinem Original-Plakat:</strong>
              {selectedPoint.originalNote}
            </div>
          )}
          {selectedPoint.correctionNote && (
            <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-sm text-amber-950 flex gap-2">
              <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
              <div>
                <strong className="block mb-0.5">Prüfungs-Tipp / Ergänzung:</strong>
                {selectedPoint.correctionNote}
              </div>
            </div>
          )}
        </div>

        {selectedPoint.relatedEventId && (
          <InternalLink
            target={{ tab: 'timeline', eventId: selectedPoint.relatedEventId }}
            onNavigate={() => onOpenEvent(selectedPoint.relatedEventId!)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#0f2544] hover:bg-[#173660] text-white text-sm font-semibold transition cursor-pointer"
          >
            Passende Ereigniskarte im Zeitstrahl öffnen
            <ArrowRight className="w-4 h-4" />
          </InternalLink>
        )}
      </div>
    </div>
  );
};
