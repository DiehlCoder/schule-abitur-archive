import React from 'react';
import { X, ExternalLink, FileText, Image as ImageIcon } from 'lucide-react';

interface OriginalFileModalProps {
  file: { label: string; path: string } | null;
  onClose: () => void;
}

export const OriginalFileModal: React.FC<OriginalFileModalProps> = ({ file, onClose }) => {
  if (!file) return null;

  const normalized = file.path.replace(/\\/g, '/');
  const url = `/originals/${normalized.split('/').map(encodeURIComponent).join('/')}`;
  const isPdf = normalized.toLowerCase().endsWith('.pdf');

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <div
        className="relative flex flex-col w-full max-w-5xl max-h-[90vh] rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#121721] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-2.5 min-w-0">
            {isPdf ? (
              <FileText className="w-5 h-5 text-indigo-500 shrink-0" />
            ) : (
              <ImageIcon className="w-5 h-5 text-indigo-500 shrink-0" />
            )}
            <div className="min-w-0">
              <p className="text-sm font-semibold text-slate-900 dark:text-slate-100 truncate">
                {file.label}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 font-mono truncate">
                {file.path}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <a
              href={url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              In neuem Tab
            </a>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-500 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              aria-label="Schließen"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-auto bg-slate-100 dark:bg-[#0b0e14] flex items-center justify-center p-4">
          {isPdf ? (
            <iframe
              src={url}
              title={file.label}
              className="w-full h-[75vh] rounded-lg border border-slate-200 dark:border-slate-800 bg-white"
            />
          ) : (
            <img
              src={url}
              alt={file.label}
              className="max-w-full max-h-[78vh] object-contain rounded-lg shadow-lg"
            />
          )}
        </div>
      </div>
    </div>
  );
};
