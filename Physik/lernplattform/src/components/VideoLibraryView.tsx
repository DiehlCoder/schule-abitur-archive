import React, { useState } from 'react';
import { Youtube, ShieldCheck } from 'lucide-react';
import { VIDEO_LIBRARY } from '../data/videoLibrary';
import { CHAPTERS } from '../data/chapters';
import { VideoCard } from './VideoSection';
import { useProgress } from '../context/ProgressContext';

export const VideoLibraryView: React.FC = () => {
  const { progress } = useProgress();
  const [chapterFilter, setChapterFilter] = useState<string>('all');
  const [langFilter, setLangFilter] = useState<'all' | 'Deutsch' | 'Englisch'>('all');
  const [diffFilter, setDiffFilter] = useState<string>('all');

  const filtered = VIDEO_LIBRARY.filter((v) => {
    if (chapterFilter !== 'all' && v.chapterId !== chapterFilter) return false;
    if (langFilter !== 'all' && v.language !== langFilter) return false;
    if (diffFilter !== 'all' && v.difficulty !== diffFilter) return false;
    return true;
  });

  const watchedCount = VIDEO_LIBRARY.filter((v) => progress.watchedVideos?.[v.id]).length;

  return (
    <div className="max-w-5xl mx-auto space-y-6 pb-16">
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#121721] p-6 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-rose-600 dark:text-rose-400">
              <Youtube className="w-4 h-4" /> Intelligente Video-Lernbibliothek
            </div>
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white mt-1">
              Alle geprüften Erklärvideos nach Kapitel & Niveau
            </h1>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
              Jedes YouTube-Video und jeder Studyflix-Link wurde live auf Verfügbarkeit, exakten Titel und Kanal geprüft (Stand: 05.12.2026).
            </p>
          </div>
          <div className="rounded-xl bg-emerald-500/10 border border-emerald-500/25 px-4 py-2.5 text-xs">
            <div className="flex items-center gap-1.5 font-semibold text-emerald-700 dark:text-emerald-300">
              <ShieldCheck className="w-4 h-4" /> {VIDEO_LIBRARY.length} Videos verifiziert
            </div>
            <div className="text-slate-600 dark:text-slate-400 mt-0.5 font-mono">
              {watchedCount} / {VIDEO_LIBRARY.length} angesehen
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 border-t border-slate-200 dark:border-slate-800 text-xs">
          <select
            value={chapterFilter}
            onChange={(e) => setChapterFilter(e.target.value)}
            className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#0b0e14] text-slate-800 dark:text-slate-200"
          >
            <option value="all">Alle Kapitel ({VIDEO_LIBRARY.length})</option>
            {CHAPTERS.map((c) => (
              <option key={c.id} value={c.id}>
                Kapitel {c.number}: {c.shortTitle}
              </option>
            ))}
          </select>

          <select
            value={langFilter}
            onChange={(e) => setLangFilter(e.target.value as 'all' | 'Deutsch' | 'Englisch')}
            className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#0b0e14] text-slate-800 dark:text-slate-200"
          >
            <option value="all">Alle Sprachen (DE & EN)</option>
            <option value="Deutsch">Nur Deutsch</option>
            <option value="Englisch">Nur Englisch (inkl. Organic Chem Tutor)</option>
          </select>

          <select
            value={diffFilter}
            onChange={(e) => setDiffFilter(e.target.value)}
            className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#0b0e14] text-slate-800 dark:text-slate-200"
          >
            <option value="all">Alle Schwierigkeitsgrade</option>
            <option value="Grundlagen">Grundlagen</option>
            <option value="Mittelstufe der Oberstufe">Mittelstufe der Oberstufe</option>
            <option value="LK-Vertiefung">LK-Vertiefung</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {filtered.map((v) => {
          const ch = CHAPTERS.find((c) => c.id === v.chapterId);
          return (
            <VideoCard
              key={v.id}
              video={v}
              showChapterLabel={ch ? `Kapitel ${ch.number} · ${ch.shortTitle}` : undefined}
            />
          );
        })}
      </div>
    </div>
  );
};
