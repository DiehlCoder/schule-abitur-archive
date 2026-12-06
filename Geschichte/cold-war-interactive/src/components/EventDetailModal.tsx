import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  HelpCircle,
  Link2,
  Sparkles,
  X
} from 'lucide-react';
import { HistoricalEvent } from '../types';
import { CATEGORY_LABELS, GLOSSARY_POPUPS, PHASES } from '../data/phasesAndMeta';
import { HistoricalMap } from './HistoricalMap';
import { InternalLink } from './InternalLink';

interface EventDetailModalProps {
  event: HistoricalEvent;
  allEvents: HistoricalEvent[];
  isCompleted: boolean;
  isCheckAnswered: boolean;
  onClose: () => void;
  onSelectEvent: (id: string) => void;
  onToggleComplete: (id: string) => void;
  onAnswerCheck: (eventId: string, correct: boolean) => void;
}

export const EventDetailModal: React.FC<EventDetailModalProps> = ({
  event,
  allEvents,
  isCompleted,
  isCheckAnswered,
  onClose,
  onSelectEvent,
  onToggleComplete,
  onAnswerCheck
}) => {
  const [showDeepDive, setShowDeepDive] = useState(false);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [activeGlossary, setActiveGlossary] = useState<string | null>(null);

  useEffect(() => {
    setShowDeepDive(false);
    setSelectedOption(null);
    setActiveGlossary(null);
  }, [event.id]);

  const currentIndex = allEvents.findIndex((e) => e.id === event.id);
  const prevEvent = currentIndex > 0 ? allEvents[currentIndex - 1] : null;
  const nextEvent = currentIndex < allEvents.length - 1 ? allEvents[currentIndex + 1] : null;
  const phaseInfo = PHASES.find((p) => p.id === event.phase);

  const relatedEvents = event.relatedIds
    .map((rid) => allEvents.find((e) => e.id === rid))
    .filter((e): e is HistoricalEvent => Boolean(e));

  // Find matching glossary terms mentioned in this event
  const fullText = `${event.title} ${event.whatHappened} ${event.whyImportant} ${event.causes.join(' ')} ${event.consequences.join(' ')}`;
  const matchedTerms = Object.keys(GLOSSARY_POPUPS).filter((key) =>
    fullText.toLowerCase().includes(key.toLowerCase())
  );

  const handleOptionClick = (idx: number) => {
    if (selectedOption !== null) return;
    setSelectedOption(idx);
    onAnswerCheck(event.id, idx === event.checkQuestion.correctIndex);
  };

  const resetLocalAndNavigate = (targetId: string) => {
    setShowDeepDive(false);
    setSelectedOption(null);
    setActiveGlossary(null);
    onSelectEvent(targetId);
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-lg overflow-hidden">
      {/* Header Bar */}
      <div className="bg-[#0f2544] text-white p-5 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-400 text-slate-950">
                {event.year}
              </span>
              {phaseInfo && (
                <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-white/15 text-slate-100">
                  {phaseInfo.shortLabel}: {phaseInfo.title}
                </span>
              )}
              {event.examRelevant && (
                <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-rose-500/90 text-white">
                  ⭐ Prüfungsrelevant
                </span>
              )}
              <span className="px-2.5 py-0.5 rounded-full text-xs bg-slate-800 text-slate-300 border border-slate-700">
                Quelle: {event.sourceTag}
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">{event.title}</h2>
            {event.textbookRef && (
              <p className="text-xs text-slate-300 mt-1.5 flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5 text-amber-300" />
                Nachlesen: {event.textbookRef}
              </p>
            )}
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white transition cursor-pointer"
            aria-label="Detailansicht schließen"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Category Pills + Tension Indicator */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-white/15">
          <div className="flex flex-wrap gap-1.5">
            {event.categories.map((cat) => (
              <span
                key={cat}
                className="px-2 py-0.5 rounded text-xs font-medium bg-white/10 text-slate-100"
              >
                {CATEGORY_LABELS[cat].label}
              </span>
            ))}
          </div>
          <div className="text-xs font-semibold flex items-center gap-2">
            <span className="text-slate-300">Didaktische Spannung:</span>
            <span
              className={`px-2 py-0.5 rounded font-bold ${
                event.tensionLevel >= 6
                  ? 'bg-red-500 text-white'
                  : event.tensionLevel > 0
                  ? 'bg-amber-400 text-slate-950'
                  : 'bg-teal-400 text-slate-950'
              }`}
            >
              {event.tensionLevel > 0 ? `+${event.tensionLevel}°` : `${event.tensionLevel}°`}
            </span>
          </div>
        </div>
      </div>

      {/* Main Content Body: Ebene 1 (Das muss ich wissen) */}
      <div className="p-5 sm:p-6 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-slate-100">
          <span className="text-xs font-bold uppercase tracking-wider text-[#0f2544] bg-blue-50 px-3 py-1 rounded-full">
            Ebene 1: Das muss ich wissen
          </span>
          <button
            onClick={() => onToggleComplete(event.id)}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-sm font-semibold transition cursor-pointer ${
              isCompleted
                ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                : 'bg-slate-100 text-slate-800 hover:bg-emerald-50 hover:text-emerald-800 border border-slate-300'
            }`}
          >
            <CheckCircle2 className="w-4 h-4" />
            {isCompleted ? 'Verstanden (+20 XP)' : 'Als verstanden markieren (+20 XP)'}
          </button>
        </div>

        {/* 1. Was ist passiert + Map */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <div className={event.mapType !== 'none' ? 'lg:col-span-7 space-y-4' : 'lg:col-span-12 space-y-4'}>
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
              <h3 className="text-sm font-bold uppercase tracking-wide text-[#0f2544] mb-1.5">
                1. Was ist passiert?
              </h3>
              <p className="text-slate-800 leading-relaxed">{event.whatHappened}</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-amber-50/70 border border-amber-200">
                <h3 className="text-sm font-bold uppercase tracking-wide text-amber-900 mb-2">
                  2. Warum ist es passiert? (Ursachen)
                </h3>
                <ul className="space-y-1.5 text-sm text-slate-800 list-disc pl-4">
                  {event.causes.map((c, i) => (
                    <li key={i}>{c}</li>
                  ))}
                </ul>
              </div>
              <div className="p-4 rounded-xl bg-rose-50/70 border border-rose-200">
                <h3 className="text-sm font-bold uppercase tracking-wide text-rose-900 mb-2">
                  3. Was waren die Folgen?
                </h3>
                <ul className="space-y-1.5 text-sm text-slate-800 list-disc pl-4">
                  {event.consequences.map((c, i) => (
                    <li key={i}>{c}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {event.mapType !== 'none' && (
            <div className="lg:col-span-5">
              <HistoricalMap mapType={event.mapType} caption={event.imageCaption} />
            </div>
          )}
        </div>

        {/* 4. Warum wichtig & 5. Merksatz */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-blue-50/70 border border-blue-200">
            <h3 className="text-sm font-bold uppercase tracking-wide text-blue-950 mb-1.5">
              4. Warum ist es wichtig?
            </h3>
            <p className="text-sm text-slate-800 leading-relaxed">{event.whyImportant}</p>
          </div>
          <div className="p-4 rounded-xl bg-[#0f2544] text-white border border-slate-800">
            <h3 className="text-xs font-bold uppercase tracking-wider text-amber-300 mb-1.5 flex items-center gap-1.5">
              <Sparkles className="w-4 h-4" />
              5. Merksatz für die Prüfung
            </h3>
            <p className="text-base font-editorial italic leading-relaxed">„{event.merksatz}“</p>
          </div>
        </div>

        {/* Cause-Effect Chain if available */}
        {event.causeEffectChain && (
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-600 mb-3">
              Ursache-Wirkungs-Kette
            </h3>
            <div className="flex flex-wrap items-center gap-2">
              {event.causeEffectChain.map((step, i) => (
                <React.Fragment key={i}>
                  <div className="px-3 py-2 rounded-lg bg-white border border-slate-200 shadow-xs text-xs sm:text-sm font-medium text-slate-800">
                    {step}
                  </div>
                  {i < event.causeEffectChain!.length - 1 && (
                    <ArrowRight className="w-4 h-4 text-amber-600 shrink-0" />
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>
        )}

        {/* Actors + Glossary Info Popups */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase text-slate-500 block mb-1.5">
              Beteiligte Personen & Staaten
            </span>
            <div className="flex flex-wrap gap-1.5">
              {event.actors.map((a) => (
                <span key={a} className="px-2.5 py-1 rounded-md bg-slate-100 text-slate-700 text-xs font-medium">
                  {a}
                </span>
              ))}
            </div>
          </div>

          {matchedTerms.length > 0 && (
            <div>
              <span className="text-xs font-bold uppercase text-slate-500 block mb-1.5">
                Begriff-Info (anklicken)
              </span>
              <div className="flex flex-wrap gap-1.5">
                {matchedTerms.map((termKey) => (
                  <button
                    key={termKey}
                    onClick={() => setActiveGlossary(activeGlossary === termKey ? null : termKey)}
                    className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-semibold border transition cursor-pointer ${
                      activeGlossary === termKey
                        ? 'bg-[#0f2544] text-white border-[#0f2544]'
                        : 'bg-teal-50 text-teal-900 border-teal-200 hover:bg-teal-100'
                    }`}
                  >
                    <HelpCircle className="w-3 h-3" />
                    {termKey}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {activeGlossary && GLOSSARY_POPUPS[activeGlossary] && (
          <div className="p-4 rounded-xl bg-teal-50 border border-teal-300 text-sm text-teal-950">
            <div className="flex justify-between items-start gap-2">
              <div>
                <p className="font-bold">{GLOSSARY_POPUPS[activeGlossary].term}</p>
                <p className="mt-1">{GLOSSARY_POPUPS[activeGlossary].shortDef}</p>
                <p className="mt-1 text-xs text-teal-800">
                  <strong>Beispiel:</strong> {GLOSSARY_POPUPS[activeGlossary].example}
                </p>
              </div>
              <button
                onClick={() => setActiveGlossary(null)}
                className="text-teal-700 hover:text-teal-950 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* 6. Inline Wissenstest */}
        <div className="p-5 rounded-xl bg-indigo-50/70 border border-indigo-200">
          <div className="flex items-center justify-between gap-2 mb-2">
            <h3 className="text-sm font-bold uppercase tracking-wide text-indigo-950">
              6. Mini-Wissenstest (+15 XP)
            </h3>
            {isCheckAnswered && (
              <span className="text-xs font-semibold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full">
                Bereits gelöst ✓
              </span>
            )}
          </div>
          <p className="font-semibold text-slate-900 mb-3">{event.checkQuestion.question}</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {event.checkQuestion.options.map((opt, idx) => {
              const isSelected = selectedOption === idx;
              const isCorrect = idx === event.checkQuestion.correctIndex;
              let btnClass = 'bg-white border-slate-200 hover:border-indigo-400 text-slate-800';
              if (selectedOption !== null) {
                if (isCorrect) btnClass = 'bg-emerald-100 border-emerald-500 text-emerald-950 font-semibold';
                else if (isSelected) btnClass = 'bg-rose-100 border-rose-500 text-rose-950';
                else btnClass = 'bg-white/60 border-slate-200 text-slate-500';
              }
              return (
                <button
                  key={idx}
                  onClick={() => handleOptionClick(idx)}
                  disabled={selectedOption !== null}
                  className={`p-3 rounded-lg border text-left text-sm transition cursor-pointer ${btnClass}`}
                >
                  {opt}
                </button>
              );
            })}
          </div>
          {selectedOption !== null && (
            <div className="mt-3 p-3 rounded-lg bg-white border border-indigo-200 text-sm text-slate-800">
              <strong
                className={
                  selectedOption === event.checkQuestion.correctIndex ? 'text-emerald-700' : 'text-rose-700'
                }
              >
                {selectedOption === event.checkQuestion.correctIndex ? 'Richtig! ' : 'Nicht ganz: '}
              </strong>
              {event.checkQuestion.explanation}
            </div>
          )}
        </div>

        {/* Ebene 2: Aufklappbares Zusatzwissen */}
        <div className="border border-slate-200 rounded-xl overflow-hidden">
          <button
            onClick={() => setShowDeepDive(!showDeepDive)}
            className="w-full px-4 py-3 bg-slate-50 hover:bg-slate-100 flex items-center justify-between text-left transition cursor-pointer"
          >
            <span className="text-xs font-bold uppercase tracking-wider text-slate-700">
              Ebene 2: Zusatzwissen, Details & Historiker-Kontroversen aufklappen
            </span>
            {showDeepDive ? (
              <ChevronUp className="w-4 h-4 text-slate-600" />
            ) : (
              <ChevronDown className="w-4 h-4 text-slate-600" />
            )}
          </button>
          {showDeepDive && (
            <div className="p-4 bg-white space-y-3 text-sm text-slate-700 border-t border-slate-200">
              <p>{event.deepDive.context}</p>
              <ul className="list-disc pl-5 space-y-1">
                {event.deepDive.details.map((d, i) => (
                  <li key={i}>{d}</li>
                ))}
              </ul>
              {event.deepDive.controversy && (
                <div className="p-3 rounded-lg bg-amber-50 border border-amber-200 text-amber-950">
                  <strong>Historische Kontroverse (AFB III):</strong> {event.deepDive.controversy}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Related Events */}
        {relatedEvents.length > 0 && (
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2 flex items-center gap-1.5">
              <Link2 className="w-3.5 h-3.5" />
              Direkte Verknüpfungen im Zeitstrahl
            </h3>
            <div className="flex flex-wrap gap-2">
              {relatedEvents.map((rel) => (
                <InternalLink
                  key={rel.id}
                  target={{ tab: 'timeline', eventId: rel.id }}
                  onNavigate={() => resetLocalAndNavigate(rel.id)}
                  className="inline-block px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-[#0f2544] hover:text-white text-slate-800 text-xs font-semibold transition cursor-pointer"
                >
                  {rel.year}: {rel.title} →
                </InternalLink>
              ))}
            </div>
          </div>
        )}

        {/* Prev / Next Navigation */}
        <div className="pt-4 border-t border-slate-200 flex items-center justify-between gap-3">
          {prevEvent ? (
            <InternalLink
              target={{ tab: 'timeline', eventId: prevEvent.id }}
              onNavigate={() => resetLocalAndNavigate(prevEvent.id)}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-slate-300 hover:bg-slate-100 text-sm font-semibold text-slate-800 transition cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span className="hidden sm:inline">{prevEvent.year}: {prevEvent.title}</span>
              <span className="sm:hidden">Vorheriges</span>
            </InternalLink>
          ) : (
            <div />
          )}
          {nextEvent && (
            <InternalLink
              target={{ tab: 'timeline', eventId: nextEvent.id }}
              onNavigate={() => resetLocalAndNavigate(nextEvent.id)}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#0f2544] hover:bg-[#173660] text-sm font-semibold text-white transition cursor-pointer"
            >
              <span className="hidden sm:inline">{nextEvent.year}: {nextEvent.title}</span>
              <span className="sm:hidden">Nächstes</span>
              <ArrowRight className="w-4 h-4" />
            </InternalLink>
          )}
        </div>
      </div>
    </div>
  );
};
