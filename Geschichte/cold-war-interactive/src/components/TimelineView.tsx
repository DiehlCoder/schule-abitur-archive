import React, { useState } from 'react';
import { CheckCircle2, Compass, Filter, Play, Star } from 'lucide-react';
import { EventCategory, HistoricalEvent, PhaseId, UserProgress } from '../types';
import { CATEGORY_LABELS, PHASES } from '../data/phasesAndMeta';
import { EventDetailModal } from './EventDetailModal';
import { InternalLink } from './InternalLink';

interface TimelineViewProps {
  events: HistoricalEvent[];
  progress: UserProgress;
  selectedEventId: string | null;
  onSelectEvent: (id: string | null) => void;
  onToggleComplete: (id: string) => void;
  onAnswerCheck: (eventId: string, correct: boolean) => void;
}

export const TimelineView: React.FC<TimelineViewProps> = ({
  events,
  progress,
  selectedEventId,
  onSelectEvent,
  onToggleComplete,
  onAnswerCheck
}) => {
  const [activeCategory, setActiveCategory] = useState<EventCategory | 'all'>('all');
  const [activePhase, setActivePhase] = useState<PhaseId | 'all'>('all');
  const [examOnly, setExamOnly] = useState(false);

  const filteredEvents = events.filter((ev) => {
    if (examOnly && !ev.examRelevant) return false;
    if (activePhase !== 'all' && ev.phase !== activePhase) return false;
    if (activeCategory !== 'all' && !ev.categories.includes(activeCategory)) return false;
    return true;
  });

  const selectedEvent = selectedEventId
    ? events.find((e) => e.id === selectedEventId) || null
    : null;

  const firstUnfinished = events.find((e) => !progress.completedEvents.includes(e.id));
  const journeyTargetId = firstUnfinished ? firstUnfinished.id : events[0].id;

  return (
    <div className="space-y-6">
      {/* Header & Journey CTA */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-amber-700">
            Herzstück · 1945–1991
          </span>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
            Interaktiver Zeitstrahl des Kalten Krieges
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Scrolle horizontal durch alle 6 Phasen und klicke ein Ereignis an, um Karte, Ursachen,
            Folgen, Merksatz und Wissenstest zu öffnen.
          </p>
        </div>
        <InternalLink
          target={{ tab: 'timeline', eventId: journeyTargetId }}
          onNavigate={() => onSelectEvent(journeyTargetId)}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0f2544] hover:bg-[#173660] text-white font-semibold text-sm transition shadow-sm shrink-0 cursor-pointer"
        >
          <Play className="w-4 h-4 fill-current" />
          Chronologische Lernreise starten
        </InternalLink>
      </div>

      {/* Phase Quick-Switch Bar */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-bold uppercase text-slate-500 mr-1 flex items-center gap-1">
            <Compass className="w-3.5 h-3.5" /> Phasen:
          </span>
          <button
            onClick={() => setActivePhase('all')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
              activePhase === 'all'
                ? 'bg-[#0f2544] text-white'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            Alle Phasen (1945–1991)
          </button>
          {PHASES.map((p) => (
            <button
              key={p.id}
              onClick={() => setActivePhase(p.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
                activePhase === p.id
                  ? 'bg-[#0f2544] text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {p.years}: {p.title}
            </button>
          ))}
        </div>

        {/* Category Filters + Exam Toggle */}
        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-100">
          <span className="text-xs font-bold uppercase text-slate-500 mr-1 flex items-center gap-1">
            <Filter className="w-3.5 h-3.5" /> Filter:
          </span>
          <button
            onClick={() => setActiveCategory('all')}
            className={`px-2.5 py-1 rounded-full text-xs font-semibold border transition cursor-pointer ${
              activeCategory === 'all'
                ? 'bg-slate-900 text-white border-slate-900'
                : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
            }`}
          >
            Alle Ereignisse
          </button>
          {(Object.keys(CATEGORY_LABELS) as EventCategory[]).map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-2.5 py-1 rounded-full text-xs font-semibold border transition cursor-pointer ${
                activeCategory === cat
                  ? 'bg-[#0f2544] text-white border-[#0f2544]'
                  : `${CATEGORY_LABELS[cat].colorClass} hover:opacity-80`
              }`}
            >
              {CATEGORY_LABELS[cat].label}
            </button>
          ))}
          <button
            onClick={() => setExamOnly(!examOnly)}
            className={`ml-auto inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold border transition cursor-pointer ${
              examOnly
                ? 'bg-rose-600 text-white border-rose-600'
                : 'bg-rose-50 text-rose-800 border-rose-200 hover:bg-rose-100'
            }`}
          >
            <Star className="w-3.5 h-3.5" />
            Nur Prüfungsrelevant
          </button>
        </div>
      </div>

      {/* Horizontal Scrollable Timeline Track */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs">
        {filteredEvents.length === 0 ? (
          <p className="text-center text-slate-500 py-8 text-sm">
            Keine Ereignisse für diese Filterkombination gefunden. Setze einen Filter zurück.
          </p>
        ) : (
          <div className="timeline-scroll overflow-x-auto pb-4">
            <div className="relative flex items-stretch gap-4 min-w-max pt-6 pb-2 px-2">
              {/* Continuous horizontal axis line */}
              <div className="absolute left-0 right-0 top-[54px] h-1 bg-slate-200 rounded-full z-0" />

              {filteredEvents.map((ev) => {
                const phase = PHASES.find((p) => p.id === ev.phase);
                const isSelected = selectedEventId === ev.id;
                const isDone = progress.completedEvents.includes(ev.id);
                const dotColor =
                  ev.tensionLevel >= 7
                    ? 'bg-red-600 border-red-200'
                    : ev.tensionLevel > 0
                    ? 'bg-amber-500 border-amber-200'
                    : 'bg-teal-600 border-teal-200';

                return (
                  <InternalLink
                    key={ev.id}
                    target={{ tab: 'timeline', eventId: ev.id }}
                    onNavigate={() => onSelectEvent(ev.id)}
                    className={`block relative z-10 w-56 shrink-0 text-left group cursor-pointer focus:outline-none`}
                  >
                    {/* Year badge */}
                    <div className="flex items-center justify-between mb-2 px-1">
                      <span className="text-xs font-extrabold text-[#0f2544] bg-slate-100 px-2 py-0.5 rounded">
                        {ev.year}
                      </span>
                      {isDone && <CheckCircle2 className="w-4 h-4 text-emerald-600" />}
                    </div>

                    {/* Timeline Node Dot */}
                    <div className="flex items-center mb-3 pl-3">
                      <div
                        className={`w-5 h-5 rounded-full border-4 transition-transform ${dotColor} ${
                          isSelected ? 'scale-125 ring-4 ring-[#0f2544]/25' : 'group-hover:scale-110'
                        }`}
                      />
                    </div>

                    {/* Event Mini-Card */}
                    <div
                      className={`p-3.5 rounded-xl border-2 transition h-36 flex flex-col justify-between ${
                        isSelected
                          ? 'bg-[#0f2544] text-white border-[#0f2544] shadow-md'
                          : 'bg-slate-50/90 hover:bg-white text-slate-900 border-slate-200 hover:border-[#0f2544]/50'
                      }`}
                    >
                      <div>
                        <span
                          className={`text-[10px] font-bold uppercase tracking-wider ${
                            isSelected ? 'text-amber-300' : 'text-slate-500'
                          }`}
                        >
                          {phase?.shortLabel}
                        </span>
                        <h3 className="font-bold text-sm leading-snug mt-0.5 line-clamp-2">
                          {ev.title}
                        </h3>
                      </div>
                      <div className="flex items-center justify-between text-[11px] pt-2 border-t border-current/10">
                        <span className={isSelected ? 'text-slate-200' : 'text-slate-500'}>
                          Spannung: {ev.tensionLevel > 0 ? `+${ev.tensionLevel}°` : `${ev.tensionLevel}°`}
                        </span>
                        <span className={isSelected ? 'text-amber-300 font-semibold' : 'text-[#0f2544] font-semibold'}>
                          Details →
                        </span>
                      </div>
                    </div>
                  </InternalLink>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Selected Event Detail Card */}
      {selectedEvent ? (
        <EventDetailModal
          event={selectedEvent}
          allEvents={events}
          isCompleted={progress.completedEvents.includes(selectedEvent.id)}
          isCheckAnswered={progress.answeredCheckQuestions.includes(selectedEvent.id)}
          onClose={() => onSelectEvent(null)}
          onSelectEvent={(id) => onSelectEvent(id)}
          onToggleComplete={onToggleComplete}
          onAnswerCheck={onAnswerCheck}
        />
      ) : (
        <div className="rounded-xl border border-dashed border-slate-300 bg-white/70 p-6 text-center text-sm text-slate-600">
          Klicke oben auf einen Punkt im Zeitstrahl (oder auf <strong>„Chronologische Lernreise starten“</strong>), um die kompakte Ereigniskarte mit Karte, Ursachen, Folgen und Wissenstest zu öffnen.
        </div>
      )}
    </div>
  );
};
