import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, Eye, MessageSquare, Sparkles } from 'lucide-react';
import { CARICATURES } from '../data/caricatures';
import { HistoricalEvent } from '../types';
import { InternalLink } from './InternalLink';

interface CaricaturesViewProps {
  events: HistoricalEvent[];
  trainedIds: string[];
  selectedCaricatureId: string;
  onSelectCaricature: (carId: string) => void;
  onMarkTrained: (carId: string) => void;
  onOpenEvent: (eventId: string) => void;
}

const STEP_LABELS: { key: keyof (typeof CARICATURES)[0]['steps']; num: number; title: string; prompt: string }[] = [
  { key: 'einleitung', num: 1, title: 'Einleitung', prompt: 'Titel, Zeichner, Jahr, Medium und zentrales Thema nennen …' },
  { key: 'beschreibung', num: 2, title: 'Beschreibung', prompt: 'Was ist konkret zu sehen? (Personen, Gegenstände, Text – noch NICHT deuten!)' },
  { key: 'analyse', num: 3, title: 'Analyse (Symbole & Stilmittel)', prompt: 'Wofür stehen die Symbole, Gegensätze, Übertreibungen oder Wortspiele?' },
  { key: 'einordnung', num: 4, title: 'Historische Einordnung', prompt: 'Welches Ereignis ist gemeint? Was passierte davor, währenddessen und danach?' },
  { key: 'intention', num: 5, title: 'Intention & Perspektive', prompt: 'Was will der Zeichner aussagen? Welche politische Sicht ist erkennbar?' },
  { key: 'bewertung', num: 6, title: 'Historische Bewertung', prompt: 'Trifft die Karikatur die Lage? Ist sie einseitig? Was lässt sie weg?' },
  { key: 'fazit', num: 7, title: 'Fazit', prompt: 'Zentrale Aussage & Einordnung in deine Fieberkurve …' }
];

export const CaricaturesView: React.FC<CaricaturesViewProps> = ({
  events,
  trainedIds,
  selectedCaricatureId,
  onSelectCaricature,
  onMarkTrained,
  onOpenEvent
}) => {
  const [viewMode, setViewMode] = useState<'overview' | 'trainer' | 'speech'>('overview');
  const [userNotes, setUserNotes] = useState<Record<string, string>>({});
  const [revealedSteps, setRevealedSteps] = useState<Record<string, boolean>>({});
  const [openQIdx, setOpenQIdx] = useState<number | null>(null);

  const car = CARICATURES.find((c) => c.id === selectedCaricatureId) || CARICATURES[0];
  const isTrained = trainedIds.includes(car.id);

  const relatedEvents = car.relatedEventIds
    .map((eid) => events.find((e) => e.id === eid))
    .filter((e): e is HistoricalEvent => Boolean(e));

  const switchCaricature = (id: string) => {
    onSelectCaricature(id);
    setOpenQIdx(null);
  };

  return (
    <div className="space-y-6">
      <div>
        <span className="text-xs font-bold uppercase tracking-wider text-rose-700">
          Deine 5 echten Prüfungskarikaturen (3 davon kommen am Montag dran!)
        </span>
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">Karikaturen-Labor & 7-Schritte-Trainer</h1>
        <p className="text-sm text-slate-600 mt-1">
          Alle Originalbilder aus deiner Datei <code>Geschichte-Karikaturen.docx</code> – inklusive
          Symbol-Legende, interaktivem Analyse-Trainer, 3-Minuten-Vortrag und Prüferfragen.
        </p>
      </div>

      {/* 5 Caricature Selector Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
        {CARICATURES.map((c) => {
          const active = c.id === car.id;
          const done = trainedIds.includes(c.id);
          return (
            <InternalLink
              key={c.id}
              target={{ tab: 'caricatures', caricatureId: c.id }}
              onNavigate={() => switchCaricature(c.id)}
              className={`block p-3 rounded-xl border text-left transition cursor-pointer ${
                active
                  ? 'bg-[#0f2544] text-white border-[#0f2544] shadow-sm'
                  : 'bg-white text-slate-800 border-slate-200 hover:border-[#0f2544]/50'
              }`}
            >
              <div className="flex items-center justify-between text-xs mb-1">
                <span className={`font-bold ${active ? 'text-amber-300' : 'text-rose-700'}`}>
                  {c.number}
                </span>
                {done && <CheckCircle2 className="w-4 h-4 text-emerald-400" />}
              </div>
              <p className="font-bold text-xs leading-snug line-clamp-2">{c.title}</p>
            </InternalLink>
          );
        })}
      </div>

      {/* Main Caricature Card */}
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
        <div className="p-5 sm:p-6 bg-slate-50 border-b border-slate-200 flex flex-col lg:flex-row gap-6 items-start">
          {/* Original Image */}
          <div className="w-full lg:w-5/12 space-y-2">
            <div className="rounded-xl overflow-hidden border border-slate-300 bg-white p-2 shadow-xs">
              <img
                src={car.imagePath}
                alt={`${car.number}: ${car.title}`}
                className="w-full max-h-[340px] object-contain mx-auto"
              />
            </div>
            {car.imageNote && (
              <p className="text-xs text-slate-600 bg-amber-50 border border-amber-200 rounded-lg p-2.5">
                {car.imageNote}
              </p>
            )}
          </div>

          {/* Right Meta + Sub-Mode Switcher */}
          <div className="w-full lg:w-7/12 space-y-4">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-rose-100 text-rose-900">
                  {car.number} · Fieberkurve: {car.feverTemp}
                </span>
                <h2 className="text-2xl font-bold text-slate-900 mt-1.5">{car.title}</h2>
                <p className="text-sm text-slate-600">{car.artistAndDate}</p>
              </div>
              <button
                onClick={() => onMarkTrained(car.id)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                  isTrained
                    ? 'bg-emerald-600 text-white'
                    : 'bg-white border border-slate-300 text-slate-800 hover:bg-emerald-50'
                }`}
              >
                <CheckCircle2 className="w-4 h-4" />
                {isTrained ? 'Trainiert ✓ (+30 XP)' : 'Als trainiert markieren (+30 XP)'}
              </button>
            </div>

            {/* Key Symbols */}
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                Wichtigste Bildelemente & Symbole
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {car.keySymbols.map((s, i) => (
                  <div key={i} className="p-2.5 rounded-lg bg-white border border-slate-200 text-xs">
                    <span className="font-bold text-[#0f2544] block">{s.symbol}</span>
                    <span className="text-slate-600">→ {s.meaning}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Related Timeline Events */}
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                Verknüpfte Ereignisse im Zeitstrahl
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {relatedEvents.map((ev) => (
                  <InternalLink
                    key={ev.id}
                    target={{ tab: 'timeline', eventId: ev.id }}
                    onNavigate={() => onOpenEvent(ev.id)}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-blue-50 hover:bg-[#0f2544] hover:text-white text-blue-950 text-xs font-semibold transition cursor-pointer"
                  >
                    {ev.year}: {ev.title}
                    <ArrowRight className="w-3 h-3" />
                  </InternalLink>
                ))}
              </div>
            </div>

            {/* Mode Buttons */}
            <div className="flex flex-wrap gap-2 pt-2">
              <button
                onClick={() => setViewMode('overview')}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition cursor-pointer ${
                  viewMode === 'overview'
                    ? 'bg-[#0f2544] text-white border-[#0f2544]'
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                Kompakte Musteranalyse
              </button>
              <button
                onClick={() => setViewMode('trainer')}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold border transition cursor-pointer ${
                  viewMode === 'trainer'
                    ? 'bg-amber-400 text-slate-950 border-amber-500'
                    : 'bg-amber-50 text-amber-950 border-amber-200 hover:bg-amber-100'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5" />
                Interaktiver 7-Schritte-Trainer
              </button>
              <button
                onClick={() => setViewMode('speech')}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold border transition cursor-pointer ${
                  viewMode === 'speech'
                    ? 'bg-teal-600 text-white border-teal-600'
                    : 'bg-teal-50 text-teal-900 border-teal-200 hover:bg-teal-100'
                }`}
              >
                <MessageSquare className="w-3.5 h-3.5" />
                Beispielvortrag & Prüferfragen
              </button>
            </div>
          </div>
        </div>

        {/* Lower Panel depending on viewMode */}
        <div className="p-5 sm:p-6">
          {viewMode === 'overview' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {STEP_LABELS.map((st) => (
                <div
                  key={st.key}
                  className={`p-4 rounded-xl border ${
                    st.key === 'fazit'
                      ? 'md:col-span-2 bg-[#0f2544] text-white border-[#0f2544]'
                      : 'bg-slate-50 border-slate-200'
                  }`}
                >
                  <h4
                    className={`text-xs font-bold uppercase tracking-wider mb-1 ${
                      st.key === 'fazit' ? 'text-amber-300' : 'text-[#0f2544]'
                    }`}
                  >
                    Schritt {st.num}: {st.title}
                  </h4>
                  <p className={`text-sm leading-relaxed ${st.key === 'fazit' ? 'text-slate-100' : 'text-slate-800'}`}>
                    {car.steps[st.key]}
                  </p>
                </div>
              ))}
            </div>
          )}

          {viewMode === 'trainer' && (
            <div className="space-y-4">
              <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-sm text-amber-950">
                <strong>Aktiv üben:</strong> Formuliere zu jedem der 7 Schritte zuerst deine eigenen
                Stichpunkte oder Sätze – und blende erst danach die Musterantwort zum Vergleich ein!
              </div>
              {STEP_LABELS.map((st) => {
                const fieldKey = `${car.id}-${st.key}`;
                const revealed = Boolean(revealedSteps[fieldKey]);
                return (
                  <div key={st.key} className="p-4 rounded-xl border border-slate-200 bg-slate-50/70 space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="font-bold text-sm text-[#0f2544]">
                        Schritt {st.num}: {st.title}
                      </h4>
                      <button
                        onClick={() =>
                          setRevealedSteps((prev) => ({ ...prev, [fieldKey]: !prev[fieldKey] }))
                        }
                        className="inline-flex items-center gap-1 px-3 py-1 rounded-lg bg-white border border-slate-300 hover:bg-slate-100 text-xs font-semibold text-slate-800 cursor-pointer"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        {revealed ? 'Musterantwort verbergen' : 'Musterantwort vergleichen'}
                      </button>
                    </div>
                    <textarea
                      rows={2}
                      value={userNotes[fieldKey] || ''}
                      onChange={(e) =>
                        setUserNotes((prev) => ({ ...prev, [fieldKey]: e.target.value }))
                      }
                      placeholder={st.prompt}
                      className="w-full p-3 rounded-lg bg-white border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#0f2544]"
                    />
                    {revealed && (
                      <div className="p-3 rounded-lg bg-emerald-50 border border-emerald-200 text-sm text-emerald-950">
                        <strong>Musterlösung:</strong> {car.steps[st.key]}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {viewMode === 'speech' && (
            <div className="space-y-6">
              <div className="p-5 rounded-xl bg-teal-50/70 border border-teal-200">
                <h3 className="text-xs font-bold uppercase tracking-wider text-teal-900 mb-2">
                  Ausformulierter Beispielvortrag (ca. 3 Minuten frei sprechen)
                </h3>
                <p className="text-sm sm:text-base text-slate-800 leading-relaxed italic">
                  „{car.sampleSpeech}“
                </p>
              </div>

              <div className="space-y-3">
                <h3 className="text-sm font-bold uppercase tracking-wider text-slate-700">
                  Mögliche Prüferfragen zu dieser Karikatur (anklicken für Musterantwort)
                </h3>
                {car.examinerQuestions.map((q, idx) => (
                  <div key={idx} className="rounded-xl border border-slate-200 overflow-hidden">
                    <button
                      onClick={() => setOpenQIdx(openQIdx === idx ? null : idx)}
                      className="w-full p-4 text-left bg-slate-50 hover:bg-slate-100 font-semibold text-sm text-slate-900 flex items-center justify-between gap-2 cursor-pointer"
                    >
                      <span>{idx + 1}. {q.question}</span>
                      <span className="text-xs text-[#0f2544] shrink-0">
                        {openQIdx === idx ? '▲' : 'Antwort ▼'}
                      </span>
                    </button>
                    {openQIdx === idx && (
                      <div className="p-4 bg-white text-sm text-slate-700 border-t border-slate-200">
                        <strong>Musterantwort:</strong> {q.answer}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
