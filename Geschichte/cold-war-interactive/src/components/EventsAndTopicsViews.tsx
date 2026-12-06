import React, { useState } from 'react';
import { ArrowDown, CheckCircle2, Globe2, Info, Scale, Search, Sparkles } from 'lucide-react';
import { HistoricalEvent, MapType, UserProgress } from '../types';
import { CATEGORY_LABELS, GLOSSARY_POPUPS, PHASES, SYSTEM_COMPARISON } from '../data/phasesAndMeta';
import { HistoricalMap } from './HistoricalMap';
import { InternalLink } from './InternalLink';

interface EventsListViewProps {
  events: HistoricalEvent[];
  progress: UserProgress;
  onOpenEvent: (id: string) => void;
}

export const EventsListView: React.FC<EventsListViewProps> = ({
  events,
  progress,
  onOpenEvent
}) => {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'todo' | 'done'>('all');

  const filtered = events.filter((ev) => {
    const done = progress.completedEvents.includes(ev.id);
    if (statusFilter === 'todo' && done) return false;
    if (statusFilter === 'done' && !done) return false;
    if (search.trim()) {
      const q = search.toLowerCase();
      return (
        ev.title.toLowerCase().includes(q) ||
        ev.year.toLowerCase().includes(q) ||
        ev.whatHappened.toLowerCase().includes(q) ||
        ev.actors.some((a) => a.toLowerCase().includes(q))
      );
    }
    return true;
  });

  return (
    <div className="space-y-5">
      <div>
        <span className="text-xs font-bold uppercase tracking-wider text-[#0f2544]">
          Alle 20 Kernereignisse (1945–1991)
        </span>
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">Historische Ereignisse</h1>
        <p className="text-sm text-slate-600 mt-1">
          Suche gezielt nach Personen, Jahren oder Themen und öffne direkt die kompakte Lernkarte.
        </p>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Suche z. B. Kubakrise, Brandt, 1979, NATO …"
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#0f2544]"
          />
        </div>
        <div className="flex gap-1.5">
          {(['all', 'todo', 'done'] as const).map((s) => (
            <button
              key={s}
              onClick={() => setStatusFilter(s)}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition cursor-pointer ${
                statusFilter === s
                  ? 'bg-[#0f2544] text-white border-[#0f2544]'
                  : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
              }`}
            >
              {s === 'all' ? 'Alle' : s === 'todo' ? 'Noch offen' : 'Verstanden ✓'}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((ev) => {
          const done = progress.completedEvents.includes(ev.id);
          const phase = PHASES.find((p) => p.id === ev.phase);
          return (
            <InternalLink
              key={ev.id}
              target={{ tab: 'timeline', eventId: ev.id }}
              onNavigate={() => onOpenEvent(ev.id)}
              className="text-left bg-white rounded-2xl border border-slate-200 hover:border-[#0f2544] p-5 shadow-xs hover:shadow-md transition flex flex-col justify-between gap-3 cursor-pointer"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="px-2 py-0.5 rounded text-xs font-bold bg-[#0f2544] text-white">
                    {ev.year}
                  </span>
                  <div className="flex items-center gap-1.5">
                    {phase && (
                      <span className={`px-2 py-0.5 rounded text-[11px] font-semibold ${phase.badgeBg}`}>
                        {phase.shortLabel}
                      </span>
                    )}
                    {done && <CheckCircle2 className="w-4 h-4 text-emerald-600" />}
                  </div>
                </div>
                <h3 className="font-bold text-slate-900 text-base">{ev.title}</h3>
                <p className="text-xs text-slate-600 mt-1.5 line-clamp-3 leading-relaxed">
                  {ev.whatHappened}
                </p>
              </div>
              <div className="pt-2 border-t border-slate-100 flex flex-wrap gap-1">
                {ev.categories.slice(0, 2).map((c) => (
                  <span
                    key={c}
                    className={`px-2 py-0.5 rounded text-[10px] font-semibold border ${CATEGORY_LABELS[c].colorClass}`}
                  >
                    {CATEGORY_LABELS[c].label}
                  </span>
                ))}
              </div>
            </InternalLink>
          );
        })}
      </div>
    </div>
  );
};

// --- THEMENWELTEN (Systemvergleich, Ursache-Wirkung, Karten-Galerie, Glossar) ---
const MAP_GALLERY: { type: MapType; title: string; subtitle: string }[] = [
  { type: 'germany-division', title: 'Teilung Deutschlands (1945–1990)', subtitle: 'BRD, DDR, Eiserner Vorhang & geteiltes Berlin' },
  { type: 'berlin-airlift', title: 'Berliner Blockade & Luftbrücke (1948/49)', subtitle: '3 Luftkorridore der „Rosinenbomber“' },
  { type: 'nato-warsaw', title: 'NATO vs. Warschauer Pakt', subtitle: 'Militärische Zweiteilung Europas ab 1949/1955' },
  { type: 'korea', title: 'Koreakrieg (1950–1953)', subtitle: 'Teilung am 38. Breitengrad – erster Stellvertreterkrieg' },
  { type: 'cuba', title: 'Kubakrise (Oktober 1962)', subtitle: 'Sowjetische Raketen vor Florida & US-„Quarantäne“' },
  { type: 'vietnam', title: 'Vietnamkrieg (1955–1975)', subtitle: '17. Breitengrad & Ho-Chi-Minh-Pfad' },
  { type: 'afghanistan', title: 'Afghanistan-Krieg (1979–1989)', subtitle: 'Sowjetischer Einmarsch & Mudschaheddin („Vietghanistan“)' }
];

const MASTER_CHAINS = [
  {
    title: 'Vom Ende des 2. Weltkriegs zum Kalten Krieg (1945–1949)',
    steps: [
      'Zweiter Weltkrieg endet (Mai 1945) – gemeinsamer Feind Hitler ist weg',
      'USA (Demokratie/Freihandel) & UdSSR (Sicherheitsgürtel/Kommunismus) verfolgen gegensätzliche Ziele',
      'Misstrauen, US-Atombombe & Sowjetisierung Osteuropas („Eiserner Vorhang“)',
      'Truman-Doktrin (Containment) & Marshallplan (1947/48)',
      'Sowjetische Gegenmaßnahmen: Zwei-Lager-Theorie, Kominform & Berliner Blockade (1948/49)',
      'Feste Blockbildung: NATO, BRD & DDR (1949) → Kalter Krieg'
    ]
  },
  {
    title: 'Von der Kubakrise (1962) zur Entspannung & zurück in die Krise (1979)',
    steps: [
      'Kubakrise (Okt. 1962): Welt steht 13 Tage lang am Rand des Atomkriegs (+10°)',
      'Gemeinsamer Schock → „Heißer Draht“ (1963), Atomwaffensperrvertrag (1968), SALT I (1972)',
      'Willy Brandts Neue Ostpolitik („Wandel durch Annäherung“) ermöglicht KSZE Helsinki (1975, -8°)',
      '1979: Sowjetische SS-20-Raketen + Einmarsch in Afghanistan lassen das Vertrauen platzen',
      'NATO-Doppelbeschluss & Reagans Hochrüstung → „Zweiter Kalter Krieg“ (+8,5°)'
    ]
  },
  {
    title: 'Warum der Kalte Krieg 1985–1991 friedlich endete',
    steps: [
      'Ineffiziente Planwirtschaft + Kosten von Wettrüsten & Afghanistan erschöpfen die UdSSR',
      'Michail Gorbatschow (1985) startet Glasnost, Perestroika & „Neues Denken“',
      'INF-Vertrag (1987) & Aufgabe der Breschnew-Doktrin (keine Panzer mehr!)',
      'Bürgerrechtsbewegungen (gestützt auf KSZE-Menschenrechte) erzwingen Mauerfall 1989',
      'Wiedervereinigung (1990), Auflösung Warschauer Pakt & Zerfall der UdSSR (1991)'
    ]
  }
];

export const TopicWorldsView: React.FC = () => {
  const [subTab, setSubTab] = useState<'comparison' | 'chains' | 'maps' | 'glossary'>('comparison');
  const [openNuance, setOpenNuance] = useState<number | null>(0);
  const [selectedMap, setSelectedMap] = useState<MapType>('germany-division');

  return (
    <div className="space-y-6">
      <div>
        <span className="text-xs font-bold uppercase tracking-wider text-teal-700">
          Visuelles Verstehen statt Textwände
        </span>
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">Themenwelten & Schaubilder</h1>
        <p className="text-sm text-slate-600 mt-1">
          Vergleiche USA und Sowjetunion, verfolge Ursache-Wirkungs-Ketten und erkunde alle 7
          historischen Brennpunkte auf der Karte.
        </p>
      </div>

      {/* Sub-navigation */}
      <div className="flex flex-wrap gap-2">
        {[
          { id: 'comparison', label: 'Systemvergleich USA vs. UdSSR', icon: Scale },
          { id: 'chains', label: 'Ursache-Wirkungs-Diagramme', icon: Sparkles },
          { id: 'maps', label: 'Interaktive Karten (7 Brennpunkte)', icon: Globe2 },
          { id: 'glossary', label: 'Schnell-Glossar', icon: Info }
        ].map((t) => {
          const Icon = t.icon;
          return (
            <button
              key={t.id}
              onClick={() => setSubTab(t.id as typeof subTab)}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold border transition cursor-pointer ${
                subTab === t.id
                  ? 'bg-[#0f2544] text-white border-[#0f2544]'
                  : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
              }`}
            >
              <Icon className="w-4 h-4" />
              {t.label}
            </button>
          );
        })}
      </div>

      {/* 1. Systemvergleich */}
      {subTab === 'comparison' && (
        <div className="space-y-4">
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 text-sm text-blue-950">
            <strong>Wichtig für die Oberstufe (AFB III):</strong> Klicke auf eine Zeile, um die
            <strong> historische Differenzierung</strong> einzublenden – so vermeidest du
            Schwarz-Weiß-Antworten in der mündlichen Prüfung!
          </div>
          <div className="space-y-3">
            {SYSTEM_COMPARISON.map((row, idx) => (
              <div
                key={row.dimension}
                className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs"
              >
                <button
                  onClick={() => setOpenNuance(openNuance === idx ? null : idx)}
                  className="w-full p-4 text-left hover:bg-slate-50 transition cursor-pointer"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#0f2544]">
                      {row.dimension}
                    </span>
                    <span className="text-xs text-slate-500">
                      {openNuance === idx ? 'Differenzierung ausblenden ▲' : 'Differenzierung zeigen ▼'}
                    </span>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div className="p-3 rounded-xl bg-blue-50/70 border border-blue-200">
                      <span className="text-[11px] font-bold uppercase text-blue-900">USA / Westblock</span>
                      <p className="text-sm text-slate-800 mt-0.5">{row.usa}</p>
                    </div>
                    <div className="p-3 rounded-xl bg-rose-50/70 border border-rose-200">
                      <span className="text-[11px] font-bold uppercase text-rose-900">Sowjetunion / Ostblock</span>
                      <p className="text-sm text-slate-800 mt-0.5">{row.ussr}</p>
                    </div>
                  </div>
                </button>
                {openNuance === idx && (
                  <div className="px-4 py-3 bg-amber-50 border-t border-amber-200 text-xs sm:text-sm text-amber-950">
                    <strong>Kritische Differenzierung:</strong> {row.nuance}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 2. Ursache-Wirkungs-Diagramme */}
      {subTab === 'chains' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {MASTER_CHAINS.map((chain) => (
            <div
              key={chain.title}
              className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs flex flex-col"
            >
              <h3 className="font-bold text-slate-900 text-base mb-4 pb-2 border-b border-slate-100">
                {chain.title}
              </h3>
              <div className="space-y-2 flex-1">
                {chain.steps.map((step, i) => (
                  <React.Fragment key={i}>
                    <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-800 font-medium">
                      <span className="inline-block w-5 h-5 rounded-full bg-[#0f2544] text-white text-xs font-bold text-center leading-5 mr-2">
                        {i + 1}
                      </span>
                      {step}
                    </div>
                    {i < chain.steps.length - 1 && (
                      <div className="flex justify-center">
                        <ArrowDown className="w-4 h-4 text-amber-600" />
                      </div>
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* 3. Interaktive Karten-Galerie */}
      {subTab === 'maps' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <div className="lg:col-span-5 space-y-2">
            {MAP_GALLERY.map((m) => (
              <button
                key={m.type}
                onClick={() => setSelectedMap(m.type)}
                className={`w-full p-3.5 rounded-xl border text-left transition cursor-pointer ${
                  selectedMap === m.type
                    ? 'bg-[#0f2544] text-white border-[#0f2544]'
                    : 'bg-white text-slate-800 border-slate-200 hover:bg-slate-50'
                }`}
              >
                <p className="font-bold text-sm">{m.title}</p>
                <p className={`text-xs mt-0.5 ${selectedMap === m.type ? 'text-slate-300' : 'text-slate-500'}`}>
                  {m.subtitle}
                </p>
              </button>
            ))}
          </div>
          <div className="lg:col-span-7">
            <HistoricalMap
              mapType={selectedMap}
              caption={MAP_GALLERY.find((m) => m.type === selectedMap)?.subtitle}
            />
          </div>
        </div>
      )}

      {/* 4. Schnell-Glossar */}
      {subTab === 'glossary' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {Object.values(GLOSSARY_POPUPS).map((g) => (
            <div key={g.term} className="bg-white rounded-xl border border-slate-200 p-4 shadow-xs">
              <h3 className="font-bold text-[#0f2544]">{g.term}</h3>
              <p className="text-sm text-slate-700 mt-1">{g.shortDef}</p>
              <p className="text-xs text-slate-500 mt-2">
                <strong>Beispiel:</strong> {g.example}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
