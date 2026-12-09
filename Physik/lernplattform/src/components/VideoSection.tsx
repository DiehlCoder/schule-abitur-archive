import React, { useState } from 'react';
import {
  Play,
  ExternalLink,
  CheckCircle2,
  Clock,
  Globe,
  ShieldCheck,
  AlertTriangle,
  Sparkles,
  Youtube,
  BookOpen,
} from 'lucide-react';
import { CHAPTER_VIDEO_PATHS, VIDEO_LIBRARY } from '../data/videoLibrary';
import type { VideoDifficulty, VideoPathRole, VideoResource } from '../types/learning';
import { MathText } from './MathText';
import { useProgress } from '../context/ProgressContext';

const roleMeta: Record<VideoPathRole, { label: string; cls: string }> = {
  einstieg: {
    label: '1 · Zuerst schauen (Einstieg)',
    cls: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-300 border-emerald-500/25',
  },
  vertiefung: {
    label: '2 · Vertiefung',
    cls: 'bg-sky-500/10 text-sky-600 dark:text-sky-300 border-sky-500/25',
  },
  rechnen: {
    label: '3 · Aufgaben & Rechnen',
    cls: 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-300 border-indigo-500/25',
  },
  lk_fokus: {
    label: '4 · LK-Vertiefung',
    cls: 'bg-purple-500/10 text-purple-600 dark:text-purple-300 border-purple-500/25',
  },
};

const diffMeta: Record<VideoDifficulty, string> = {
  Grundlagen: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-300',
  'Mittelstufe der Oberstufe': 'bg-sky-500/10 text-sky-600 dark:text-sky-300',
  'LK-Vertiefung': 'bg-purple-500/10 text-purple-600 dark:text-purple-300',
};

export const VideoCard: React.FC<{ video: VideoResource; showChapterLabel?: string }> = ({
  video,
  showChapterLabel,
}) => {
  const { progress, toggleVideoWatched } = useProgress();
  const [embedActive, setEmbedActive] = useState(false);

  const watched = Boolean(progress.watchedVideos?.[video.id]);
  const role = roleMeta[video.pathRole];

  return (
    <div
      className={`rounded-2xl border bg-white dark:bg-[#121721] overflow-hidden transition-all ${
        watched
          ? 'border-emerald-500/40'
          : 'border-slate-200 dark:border-slate-800 hover:border-indigo-500/40'
      }`}
    >
      {/* Video Preview / Embed Area */}
      {video.platform === 'YouTube' && video.youtubeId ? (
        <div className="relative aspect-video bg-slate-950 overflow-hidden">
          {embedActive ? (
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}?autoplay=1&rel=0`}
              title={video.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="w-full h-full border-0"
            />
          ) : (
            <button
              type="button"
              onClick={() => setEmbedActive(true)}
              className="relative w-full h-full group text-left"
              aria-label={`Video abspielen: ${video.title}`}
            >
              <img
                src={`https://i.ytimg.com/vi/${video.youtubeId}/hqdefault.jpg`}
                alt={video.title}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 opacity-90"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent flex items-center justify-center">
                <div className="w-14 h-14 rounded-full bg-indigo-600/95 group-hover:bg-indigo-500 text-white flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform">
                  <Play className="w-6 h-6 ml-0.5 fill-current" />
                </div>
              </div>
              {video.duration && (
                <span className="absolute bottom-2.5 right-2.5 px-2 py-0.5 rounded-md bg-slate-950/85 text-white text-xs font-mono font-semibold">
                  {video.duration}
                </span>
              )}
              <span className="absolute top-2.5 left-2.5 inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-rose-600/90 text-white text-[11px] font-semibold">
                <Youtube className="w-3.5 h-3.5" /> YouTube
              </span>
            </button>
          )}
        </div>
      ) : (
        <div className="p-5 bg-gradient-to-br from-sky-500/15 via-indigo-500/10 to-slate-900/5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-sky-600 text-white flex items-center justify-center shrink-0">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs font-bold text-sky-600 dark:text-sky-400">
                Studyflix · Offizieller Direktlink
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400">
                Kein unautorisiertes Embed – öffnet direkt auf studyflix.de
              </div>
            </div>
          </div>
          <a
            href={video.url}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-xs font-semibold transition-colors shrink-0"
          >
            Auf Studyflix öffnen <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      )}

      {/* Metadata & Didactic Details */}
      <div className="p-5 space-y-3.5">
        <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
          <span className={`px-2 py-0.5 rounded-full border font-semibold ${role.cls}`}>
            {role.label}
          </span>
          <span className={`px-2 py-0.5 rounded-full font-medium ${diffMeta[video.difficulty]}`}>
            {video.difficulty}
          </span>
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
            <Globe className="w-3 h-3" /> {video.language}
          </span>
          {video.duration && (
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-mono">
              <Clock className="w-3 h-3" /> {video.duration}
            </span>
          )}
          <span
            className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-300 ml-auto"
            title={`Verfügbarkeit geprüft am ${video.verifiedAt}`}
          >
            <ShieldCheck className="w-3 h-3" /> Geprüft
          </span>
        </div>

        <div>
          {showChapterLabel && (
            <div className="text-[11px] font-semibold text-indigo-500 mb-0.5">
              {showChapterLabel}
            </div>
          )}
          <h3 className="text-base font-bold text-slate-900 dark:text-white leading-snug">
            {video.title}
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Kanal / Anbieter: <strong className="text-slate-700 dark:text-slate-200">{video.channel}</strong>
          </p>
        </div>

        <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
          <MathText text={video.summary} />
        </p>

        {/* Covered aspects */}
        <div className="flex flex-wrap gap-1.5">
          {video.coveredAspects.map((asp, i) => (
            <span
              key={i}
              className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800/90 text-[11px] text-slate-600 dark:text-slate-300"
            >
              {asp}
            </span>
          ))}
        </div>

        {/* Why recommended */}
        <div className="rounded-xl bg-indigo-500/5 border border-indigo-500/20 p-3 text-xs text-slate-700 dark:text-slate-200">
          <strong className="text-indigo-600 dark:text-indigo-300">Warum empfehlenswert: </strong>
          <MathText text={video.whyRecommended} />
        </div>

        {video.scopeNote && (
          <div className="flex items-start gap-2 rounded-xl bg-amber-500/10 border border-amber-500/25 p-2.5 text-xs text-amber-800 dark:text-amber-200">
            <AlertTriangle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
            <span>{video.scopeNote}</span>
          </div>
        )}

        {/* Footer Actions */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
          <button
            type="button"
            onClick={() => toggleVideoWatched(video.id)}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
              watched
                ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
            }`}
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
            {watched ? 'Gesehen ✓' : 'Als gesehen markieren'}
          </button>

          <a
            href={video.url}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 text-xs font-medium text-indigo-600 dark:text-indigo-400 hover:underline"
          >
            Direktlink öffnen <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
};

export const VideoSection: React.FC<{ chapterId: string }> = ({ chapterId }) => {
  const videos = VIDEO_LIBRARY.filter((v) => v.chapterId === chapterId).sort(
    (a, b) => a.pathStep - b.pathStep
  );
  const pathInfo = CHAPTER_VIDEO_PATHS[chapterId];

  if (videos.length === 0) return null;

  return (
    <section className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 px-1">
        <div className="flex items-center gap-2.5">
          <Youtube className="w-5 h-5 text-rose-500" />
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            Videos zum Thema
          </h2>
        </div>
        <span className="text-xs text-slate-500">
          {videos.length} geprüfte Videos (YouTube & Studyflix)
        </span>
      </div>

      {/* Recommended Video Learning Path */}
      {pathInfo && (
        <div className="rounded-2xl border border-indigo-500/25 bg-indigo-500/5 p-5 space-y-2.5">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-300">
            <Sparkles className="w-4 h-4" /> Empfohlener Video-Lernpfad für dieses Kapitel
          </div>
          <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
            {pathInfo.pathRationale}
          </p>
          {pathInfo.missingTopicNote && (
            <div className="rounded-xl bg-amber-500/10 border border-amber-500/25 p-3 text-xs text-amber-800 dark:text-amber-200">
              <strong>Transparenz-Hinweis: </strong>
              <MathText text={pathInfo.missingTopicNote} />
            </div>
          )}
        </div>
      )}

      {/* Video Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {videos.map((v) => (
          <VideoCard key={v.id} video={v} />
        ))}
      </div>
    </section>
  );
};
