import React from 'react';
import { BookOpen, Sparkles, FileText, GraduationCap, PenTool } from 'lucide-react';
import type { SourceRef, SourceKind } from '../types/learning';

interface SourceBadgeProps {
  source: SourceRef;
  onOpenFile?: (file: { label: string; path: string }) => void;
}

const kindMeta: Record<SourceKind, { prefix: string; classes: string; icon: React.ReactNode }> = {
  unterricht: {
    prefix: 'Unterricht',
    classes:
      'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-500/25 hover:bg-emerald-500/20',
    icon: <BookOpen className="w-3 h-3" />,
  },
  iqb: {
    prefix: 'IQB 2024',
    classes:
      'bg-sky-500/10 text-sky-700 dark:text-sky-300 border-sky-500/25 hover:bg-sky-500/20',
    icon: <FileText className="w-3 h-3" />,
  },
  kcgo_lk: {
    prefix: 'KCGO-LK',
    classes:
      'bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 border-indigo-500/25 hover:bg-indigo-500/20',
    icon: <GraduationCap className="w-3 h-3" />,
  },
  ergaenzung: {
    prefix: 'Didaktische Ergänzung',
    classes:
      'bg-amber-500/10 text-amber-700 dark:text-amber-300 border-amber-500/25 hover:bg-amber-500/20',
    icon: <Sparkles className="w-3 h-3" />,
  },
  eigene_uebung: {
    prefix: 'Eigene Übungsaufgabe',
    classes:
      'bg-violet-500/10 text-violet-700 dark:text-violet-300 border-violet-500/25 hover:bg-violet-500/20',
    icon: <PenTool className="w-3 h-3" />,
  },
};

export const SourceBadge: React.FC<SourceBadgeProps> = ({ source, onOpenFile }) => {
  const meta = kindMeta[source.kind];
  const clickable = Boolean(source.file && onOpenFile);

  const content = (
    <>
      {meta.icon}
      <span className="font-semibold">{meta.prefix}:</span>
      <span>{source.label}</span>
    </>
  );

  if (clickable && source.file && onOpenFile) {
    return (
      <button
        type="button"
        onClick={() => onOpenFile({ label: source.label, path: source.file! })}
        className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs rounded-full border transition-colors cursor-pointer ${meta.classes}`}
        title="Originaldatei ansehen"
      >
        {content}
      </button>
    );
  }

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs rounded-full border ${meta.classes}`}
    >
      {content}
    </span>
  );
};
