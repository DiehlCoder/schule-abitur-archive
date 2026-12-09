import React, { useState } from 'react';
import {
  LayoutDashboard,
  FileText,
  Brain,
  ClipboardCheck,
  Sun,
  Moon,
  Menu,
  X,
  CheckCircle2,
  Circle,
  Clock,
  Atom,
  BookOpen,
  Youtube,
} from 'lucide-react';
import { CHAPTERS } from './data/chapters';
import { ProgressProvider, useProgress } from './context/ProgressContext';
import { DashboardView } from './components/DashboardView';
import { ChapterView } from './components/ChapterView';
import { OriginalTasksView } from './components/OriginalTasksView';
import { CoachView } from './components/CoachView';
import { ExamTrainerView } from './components/ExamTrainerView';
import { VideoLibraryView } from './components/VideoLibraryView';
import { OriginalFileModal } from './components/OriginalFileModal';

type NavView = 'dashboard' | 'chapter' | 'originals' | 'videos' | 'coach' | 'exam';

const AppShell: React.FC = () => {
  const { progress, theme, toggleTheme } = useProgress();
  const [view, setView] = useState<NavView>('dashboard');
  const [activeChapterId, setActiveChapterId] = useState<string>(CHAPTERS[0].id);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [modalFile, setModalFile] = useState<{ label: string; path: string } | null>(null);

  const activeChapterIndex = CHAPTERS.findIndex((c) => c.id === activeChapterId);
  const activeChapter = CHAPTERS[activeChapterIndex] ?? CHAPTERS[0];

  const selectChapter = (id: string) => {
    setActiveChapterId(id);
    setView('chapter');
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const selectView = (next: NavView) => {
    setView(next);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const masteredCount = CHAPTERS.filter((c) => progress.chapterStatus[c.id] === 'mastered').length;

  const sidebarContent = (
    <div className="flex flex-col h-full">
      {/* Brand */}
      <div className="px-4 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
        <button
          type="button"
          onClick={() => selectView('dashboard')}
          className="flex items-center gap-2.5 text-left"
        >
          <div className="w-8 h-8 rounded-xl bg-indigo-600 text-white flex items-center justify-center shadow-sm">
            <Atom className="w-4.5 h-4.5" />
          </div>
          <div>
            <div className="text-sm font-bold tracking-tight text-slate-900 dark:text-white leading-tight">
              Physik LK Q3
            </div>
            <div className="text-[11px] text-slate-500">Hessen · Wellenoptik</div>
          </div>
        </button>
        <button
          type="button"
          onClick={toggleTheme}
          className="p-2 rounded-lg text-slate-500 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          aria-label="Design umschalten"
          title={theme === 'dark' ? 'Heller Modus' : 'Dunkler Modus'}
        >
          {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-5">
        <div className="space-y-1">
          <button
            type="button"
            onClick={() => selectView('dashboard')}
            className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm font-medium transition-colors ${
              view === 'dashboard'
                ? 'bg-indigo-600 text-white'
                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/80'
            }`}
          >
            <LayoutDashboard className="w-4 h-4" />
            Dashboard
          </button>
          <button
            type="button"
            onClick={() => selectView('originals')}
            className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm font-medium transition-colors ${
              view === 'originals'
                ? 'bg-indigo-600 text-white'
                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/80'
            }`}
          >
            <FileText className="w-4 h-4" />
            Originalaufgaben
          </button>
          <button
            type="button"
            onClick={() => selectView('videos')}
            className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm font-medium transition-colors ${
              view === 'videos'
                ? 'bg-indigo-600 text-white'
                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/80'
            }`}
          >
            <Youtube className="w-4 h-4" />
            Video-Bibliothek
          </button>
          <button
            type="button"
            onClick={() => selectView('coach')}
            className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm font-medium transition-colors ${
              view === 'coach'
                ? 'bg-indigo-600 text-white'
                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/80'
            }`}
          >
            <Brain className="w-4 h-4" />
            Lerncoach
          </button>
          <button
            type="button"
            onClick={() => selectView('exam')}
            className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm font-medium transition-colors ${
              view === 'exam'
                ? 'bg-indigo-600 text-white'
                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/80'
            }`}
          >
            <ClipboardCheck className="w-4 h-4" />
            Klausurtrainer
          </button>
        </div>

        {/* Chapters */}
        <div className="space-y-1">
          <div className="px-3 pb-1 text-[11px] font-semibold uppercase tracking-wider text-slate-400 flex items-center justify-between">
            <span>Lernkapitel</span>
            <span className="font-mono">
              {masteredCount}/{CHAPTERS.length}
            </span>
          </div>
          {CHAPTERS.map((ch) => {
            const isSelected = view === 'chapter' && activeChapterId === ch.id;
            const st = progress.chapterStatus[ch.id] ?? 'not_started';
            return (
              <button
                key={ch.id}
                type="button"
                onClick={() => selectChapter(ch.id)}
                className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-left text-xs transition-colors ${
                  isSelected
                    ? 'bg-indigo-500/15 text-indigo-700 dark:text-indigo-200 font-semibold border border-indigo-500/30'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/70'
                }`}
              >
                {st === 'mastered' ? (
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                ) : st === 'in_progress' ? (
                  <Clock className="w-3.5 h-3.5 text-indigo-500 shrink-0" />
                ) : (
                  <Circle className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                )}
                <span className="font-mono text-[11px] text-slate-400 shrink-0">{ch.number}</span>
                <span className="truncate">{ch.shortTitle}</span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Footer Quick Link to IQB PDF */}
      <div className="p-3 border-t border-slate-200 dark:border-slate-800">
        <button
          type="button"
          onClick={() =>
            setModalFile({
              label: 'IQB/KMK Formelsammlung (Stand 14.02.2024)',
              path: 'Mathematisch-naturwissenschaftliche_Formelsammlung.pdf',
            })
          }
          className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-medium bg-slate-100 dark:bg-slate-900 hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 transition-colors"
        >
          <BookOpen className="w-3.5 h-3.5 text-indigo-500 shrink-0" />
          <span className="truncate">IQB-Formelsammlung (PDF)</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex bg-slate-50 dark:bg-[#0b0e14] text-slate-900 dark:text-slate-100">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-72 shrink-0 border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-[#10141d] sticky top-0 h-screen">
        {sidebarContent}
      </aside>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-40 lg:hidden bg-slate-950/60 backdrop-blur-sm"
          onClick={() => setMobileMenuOpen(false)}
        >
          <aside
            className="w-72 h-full bg-white dark:bg-[#10141d] border-r border-slate-200 dark:border-slate-800 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            {sidebarContent}
          </aside>
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Mobile Topbar */}
        <header className="lg:hidden sticky top-0 z-30 flex items-center justify-between px-4 py-3 border-b border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-[#10141d]/95 backdrop-blur">
          <button
            type="button"
            onClick={() => setMobileMenuOpen((o) => !o)}
            className="p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
            aria-label="Menü"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
          <span className="text-sm font-bold text-slate-900 dark:text-white">
            Physik LK Q3 · Wellen
          </span>
          <button
            type="button"
            onClick={toggleTheme}
            className="p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
            aria-label="Design umschalten"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          {view === 'dashboard' && (
            <DashboardView
              onSelectChapter={selectChapter}
              onNavigate={(v) => selectView(v)}
              onOpenFile={setModalFile}
            />
          )}
          {view === 'chapter' && (
            <ChapterView
              key={activeChapter.id}
              chapter={activeChapter}
              onOpenFile={setModalFile}
              onNextChapter={
                activeChapterIndex < CHAPTERS.length - 1
                  ? () => selectChapter(CHAPTERS[activeChapterIndex + 1].id)
                  : undefined
              }
            />
          )}
          {view === 'originals' && (
            <OriginalTasksView onOpenFile={setModalFile} onSelectChapter={selectChapter} />
          )}
          {view === 'videos' && <VideoLibraryView />}
          {view === 'coach' && (
            <CoachView onSelectChapter={selectChapter} onOpenFile={setModalFile} />
          )}
          {view === 'exam' && <ExamTrainerView onSelectChapter={selectChapter} />}
        </main>
      </div>

      <OriginalFileModal file={modalFile} onClose={() => setModalFile(null)} />
    </div>
  );
};

export const App: React.FC = () => (
  <ProgressProvider>
    <AppShell />
  </ProgressProvider>
);

export default App;
