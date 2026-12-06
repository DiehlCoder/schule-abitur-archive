import React from 'react';
import { NavTab } from '../types';

export interface RouteTarget {
  tab: NavTab;
  eventId?: string | null;
  caricatureId?: string | null;
}

const VALID_TABS: NavTab[] = [
  'dashboard',
  'timeline',
  'events',
  'topics',
  'quiz',
  'flashcards',
  'caricatures',
  'fevercurve',
  'exam'
];

export function buildRouteUrl(target: RouteTarget): string {
  const params = new URLSearchParams();
  if (target.tab !== 'dashboard') {
    params.set('tab', target.tab);
  }
  if (target.eventId) {
    params.set('event', target.eventId);
  }
  if (target.caricatureId) {
    params.set('car', target.caricatureId);
  }
  const query = params.toString();
  const basePath = window.location.pathname || '/';
  return query ? `${basePath}?${query}` : basePath;
}

export function parseCurrentRoute(): RouteTarget {
  const params = new URLSearchParams(window.location.search);
  const rawTab = params.get('tab') as NavTab | null;
  const eventId = params.get('event');
  const caricatureId = params.get('car');

  let tab: NavTab = rawTab && VALID_TABS.includes(rawTab) ? rawTab : 'dashboard';
  // If an event param is provided without a tab, open the timeline directly
  if (!rawTab && eventId) {
    tab = 'timeline';
  }
  // If a caricature param is provided without a tab, open caricatures directly
  if (!rawTab && caricatureId) {
    tab = 'caricatures';
  }

  return {
    tab,
    eventId: eventId || null,
    caricatureId: caricatureId || null
  };
}

export function isPlainLeftClick(e: React.MouseEvent<HTMLAnchorElement>): boolean {
  return (
    e.button === 0 &&
    !e.metaKey &&
    !e.ctrlKey &&
    !e.shiftKey &&
    !e.altKey &&
    !e.defaultPrevented
  );
}
