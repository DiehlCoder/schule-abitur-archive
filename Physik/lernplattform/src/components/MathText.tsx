import React, { useMemo } from 'react';
import katex from 'katex';

interface FormulaProps {
  tex: string;
  display?: boolean;
  className?: string;
}

export const Formula: React.FC<FormulaProps> = ({ tex, display = false, className = '' }) => {
  const html = useMemo(() => {
    try {
      return katex.renderToString(tex, {
        displayMode: display,
        throwOnError: false,
        strict: false,
      });
    } catch {
      return tex;
    }
  }, [tex, display]);

  if (display) {
    return (
      <div
        className={`my-2 overflow-x-auto ${className}`}
        dangerouslySetInnerHTML={{ __html: html }}
      />
    );
  }

  return (
    <span
      className={className}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
};

interface MathTextProps {
  text: string;
  className?: string;
}

/**
 * Renders prose containing inline `$...$` and display `$$...$$` LaTeX expressions
 * as well as `**bold**` emphasis cleanly with KaTeX.
 */
export const MathText: React.FC<MathTextProps> = ({ text, className = '' }) => {
  const parts = useMemo(() => {
    const regex = /(\$\$[\s\S]+?\$\$|\$[^$\n]+?\$|\*\*[^*]+?\*\*)/g;
    const tokens: { type: 'text' | 'inline' | 'display' | 'bold'; value: string }[] = [];
    let lastIndex = 0;
    let match: RegExpExecArray | null;

    while ((match = regex.exec(text)) !== null) {
      if (match.index > lastIndex) {
        tokens.push({ type: 'text', value: text.slice(lastIndex, match.index) });
      }
      const raw = match[0];
      if (raw.startsWith('$$') && raw.endsWith('$$')) {
        tokens.push({ type: 'display', value: raw.slice(2, -2).trim() });
      } else if (raw.startsWith('$') && raw.endsWith('$')) {
        tokens.push({ type: 'inline', value: raw.slice(1, -1) });
      } else if (raw.startsWith('**') && raw.endsWith('**')) {
        tokens.push({ type: 'bold', value: raw.slice(2, -2) });
      }
      lastIndex = regex.lastIndex;
    }
    if (lastIndex < text.length) {
      tokens.push({ type: 'text', value: text.slice(lastIndex) });
    }
    return tokens;
  }, [text]);

  return (
    <span className={className}>
      {parts.map((part, idx) => {
        if (part.type === 'display') {
          return <Formula key={idx} tex={part.value} display />;
        }
        if (part.type === 'inline') {
          return <Formula key={idx} tex={part.value} />;
        }
        if (part.type === 'bold') {
          return (
            <strong key={idx} className="font-semibold text-slate-900 dark:text-slate-50">
              {part.value}
            </strong>
          );
        }
        return <React.Fragment key={idx}>{part.value}</React.Fragment>;
      })}
    </span>
  );
};
