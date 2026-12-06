import React from 'react';
import { buildRouteUrl, isPlainLeftClick, RouteTarget } from '../utils/navigation';

interface InternalLinkProps extends Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, 'href' | 'onClick'> {
  target: RouteTarget;
  onNavigate: () => void;
  children: React.ReactNode;
}

/**
 * Renders a native HTML `<a href="...">` element so that right-click ("Open link in new tab"),
 * middle-click, Ctrl+Click, and Ctrl+Shift+Click all work natively in the browser, while a
 * plain left-click performs instant SPA navigation without a full page reload.
 */
export const InternalLink: React.FC<InternalLinkProps> = ({
  target,
  onNavigate,
  children,
  ...rest
}) => {
  const href = buildRouteUrl(target);

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (isPlainLeftClick(e)) {
      e.preventDefault();
      onNavigate();
    }
  };

  return (
    <a href={href} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
};
