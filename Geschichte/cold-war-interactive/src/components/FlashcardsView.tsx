import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, RotateCw } from 'lucide-react';
import { FLASHCARDS } from '../data/quizzesAndCards';
import { FlashcardItem, FlashcardStatus } from '../types';

interface FlashcardsViewProps {
  statusMap: Record<string, FlashcardStatus>;
  onRateCard: (cardId: string, status: FlashcardStatus) => void;
}

export const FlashcardsView: React.FC<FlashcardsViewProps> = ({ statusMap, onRateCard }) => {
  const [catFilter, setCatFilter] = useState<FlashcardItem['category'] | 'Alle' | 'Wiederholen'>('Alle');
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const cards = FLASHCARDS.filter((c) => {
    if (catFilter === 'Alle') return true;
    if (catFilter === 'Wiederholen') {
      const s = statusMap[c.id];
      return s === 'review' || s === 'unknown';
    }
    return c.category === catFilter;
  });

  const safeIdx = cards.length > 0 ? Math.min(index, cards.length - 1) : 0;
  const card = cards[safeIdx];

  const knownCount = FLASHCARDS.filter((c) => statusMap[c.id] === 'known').length;
  const reviewCount = FLASHCARDS.filter((c) => statusMap[c.id] === 'review').length;
  const unknownCount = FLASHCARDS.filter((c) => statusMap[c.id] === 'unknown').length;

  const handleNext = () => {
    setFlipped(false);
    setIndex((prev) => (prev + 1 < cards.length ? prev + 1 : 0));
  };

  const handlePrev = () => {
    setFlipped(false);
    setIndex((prev) => (prev - 1 >= 0 ? prev - 1 : cards.length - 1));
  };

  const rateAndNext = (status: FlashcardStatus) => {
    if (!card) return;
    onRateCard(card.id, status);
    handleNext();
  };

  return (
    <div className="space-y-6">
      <div>
        <span className="text-xs font-bold uppercase tracking-wider text-indigo-700">
          30 Prüfungs-Karteikarten · Lokal gespeichert
        </span>
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">Karteikarten-Trainer</h1>
        <p className="text-sm text-slate-600 mt-1">
          Klicke die Karte zum Umdrehen an und schätze ehrlich ein, wie sicher du die Antwort frei erklären kannst.
        </p>
      </div>

      {/* Status Summary */}
      <div className="grid grid-cols-3 gap-3">
        <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-3 text-center">
          <p className="text-2xl font-bold text-emerald-800">{knownCount}</p>
          <p className="text-xs font-semibold text-emerald-700">Kann ich</p>
        </div>
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 text-center">
          <p className="text-2xl font-bold text-amber-800">{reviewCount}</p>
          <p className="text-xs font-semibold text-amber-700">Wiederholen</p>
        </div>
        <div className="bg-rose-50 border border-rose-200 rounded-xl p-3 text-center">
          <p className="text-2xl font-bold text-rose-800">{unknownCount}</p>
          <p className="text-xs font-semibold text-rose-700">Noch nicht</p>
        </div>
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap gap-2">
        {(['Alle', 'Wiederholen', 'Fachbegriff', 'Vertrag', 'Person', 'Jahreszahl', 'Ursache & Folge'] as const).map(
          (cat) => (
            <button
              key={cat}
              onClick={() => {
                setCatFilter(cat);
                setIndex(0);
                setFlipped(false);
              }}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition cursor-pointer ${
                catFilter === cat
                  ? 'bg-[#0f2544] text-white border-[#0f2544]'
                  : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
              }`}
            >
              {cat}
            </button>
          )
        )}
      </div>

      {/* Flashcard Stage */}
      {!card ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center text-sm text-slate-600">
          Keine Karten in dieser Auswahl! Wähle oben „Alle“, um weiterzulernen.
        </div>
      ) : (
        <div className="max-w-2xl mx-auto space-y-4">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>
              Karte <strong>{safeIdx + 1}</strong> von {cards.length} · Kategorie: <strong>{card.category}</strong>
            </span>
            <span>
              Status:{' '}
              <strong>
                {statusMap[card.id] === 'known'
                  ? 'Kann ich ✓'
                  : statusMap[card.id] === 'review'
                  ? 'Wiederholen'
                  : statusMap[card.id] === 'unknown'
                  ? 'Noch nicht'
                  : 'Neu'}
              </strong>
            </span>
          </div>

          <button
            onClick={() => setFlipped(!flipped)}
            className={`w-full min-h-[260px] rounded-2xl border-2 p-6 sm:p-8 text-left flex flex-col justify-between shadow-sm transition cursor-pointer ${
              flipped
                ? 'bg-[#0f2544] text-white border-[#0f2544]'
                : 'bg-white text-slate-900 border-slate-200 hover:border-[#0f2544]'
            }`}
          >
            <div className="flex items-center justify-between">
              <span
                className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${
                  flipped ? 'bg-amber-400 text-slate-950' : 'bg-slate-100 text-slate-700'
                }`}
              >
                {flipped ? 'Antwort (Rückseite)' : 'Frage (Vorderseite)'}
              </span>
              <span className={`inline-flex items-center gap-1 text-xs ${flipped ? 'text-slate-300' : 'text-slate-400'}`}>
                <RotateCw className="w-3.5 h-3.5" /> Klicken zum Umdrehen
              </span>
            </div>

            {!flipped ? (
              <div className="my-6 text-center">
                <p className="text-xl sm:text-2xl font-bold leading-snug">{card.front}</p>
              </div>
            ) : (
              <div className="my-4 space-y-3">
                <p className="text-lg sm:text-xl font-semibold leading-relaxed">{card.back}</p>
                <p className="text-xs sm:text-sm text-amber-200 bg-white/10 p-3 rounded-xl">
                  <strong>Beispiel / Kontext:</strong> {card.example}
                </p>
              </div>
            )}

            <div className="text-xs opacity-70 text-center">
              {flipped ? 'Bewerte dich unten ehrlich, um deinen Lernstatus zu speichern.' : 'Überlege dir zuerst die Antwort im Kopf!'}
            </div>
          </button>

          {/* Self-Assessment Buttons */}
          <div className="grid grid-cols-3 gap-2.5">
            <button
              onClick={() => rateAndNext('unknown')}
              className="py-3 px-3 rounded-xl bg-rose-50 hover:bg-rose-100 border border-rose-200 text-rose-900 font-bold text-xs sm:text-sm transition cursor-pointer"
            >
              Kann ich noch nicht
            </button>
            <button
              onClick={() => rateAndNext('review')}
              className="py-3 px-3 rounded-xl bg-amber-50 hover:bg-amber-100 border border-amber-200 text-amber-900 font-bold text-xs sm:text-sm transition cursor-pointer"
            >
              Muss ich wiederholen
            </button>
            <button
              onClick={() => rateAndNext('known')}
              className="py-3 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs sm:text-sm transition cursor-pointer"
            >
              Kann ich (+5 XP)
            </button>
          </div>

          <div className="flex items-center justify-between pt-2">
            <button
              onClick={handlePrev}
              className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600 hover:text-slate-900 cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" /> Vorherige Karte
            </button>
            <button
              onClick={handleNext}
              className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600 hover:text-slate-900 cursor-pointer"
            >
              Nächste Karte <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
