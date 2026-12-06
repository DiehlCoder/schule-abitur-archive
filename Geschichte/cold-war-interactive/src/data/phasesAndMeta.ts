import { EventCategory, GlossaryTerm, PhaseId } from '../types';

export interface PhaseInfo {
  id: PhaseId;
  shortLabel: string;
  years: string;
  title: string;
  subtitle: string;
  color: string;
  badgeBg: string;
  borderColor: string;
  summary: string;
}

export const PHASES: PhaseInfo[] = [
  {
    id: 'phase1',
    shortLabel: 'Phase 1',
    years: '1945–1949',
    title: 'Entstehung & Beginn',
    subtitle: 'Zerfall der Anti-Hitler-Koalition und Teilung Europas',
    color: '#d97706',
    badgeBg: 'bg-amber-100 text-amber-900',
    borderColor: 'border-amber-400',
    summary: 'Aus Weltkriegs-Verbündeten werden ideologische Gegner. Truman-Doktrin, Marshallplan, Berlin-Blockade und NATO teilen Europa.'
  },
  {
    id: 'phase2',
    shortLabel: 'Phase 2',
    years: '1950–1953',
    title: 'Erste Stellvertreterkriege',
    subtitle: 'Koreakrieg, Wettrüsten und atomare Abschreckung',
    color: '#dc2626',
    badgeBg: 'bg-red-100 text-red-900',
    borderColor: 'border-red-400',
    summary: 'Der Konflikt wird global und blutig: Der Koreakrieg und das Ende des US-Atommonopols treiben beide Blöcke in ein massives Wettrüsten.'
  },
  {
    id: 'phase3',
    shortLabel: 'Phase 3',
    years: '1953–1962',
    title: 'Verschärfte Blockkonfrontation',
    subtitle: 'Warschauer Pakt, Berliner Mauer und Kubakrise',
    color: '#b91c1c',
    badgeBg: 'bg-rose-100 text-rose-900',
    borderColor: 'border-rose-500',
    summary: 'Europa wird militärisch zementiert. Nach dem Mauerbau 1961 steht die Welt in der Kubakrise 1962 unmittelbar vor dem Atomkrieg.'
  },
  {
    id: 'phase4',
    shortLabel: 'Phase 4',
    years: '1962–1975',
    title: 'Entspannung & Stellvertreterkriege',
    subtitle: 'Ostpolitik, SALT I, KSZE – aber auch Vietnam und Prag',
    color: '#0d9488',
    badgeBg: 'bg-teal-100 text-teal-900',
    borderColor: 'border-teal-500',
    summary: 'Der Schock von Kuba führt in Europa zu Dialog, Ostverträgen und Helsinki (1975) – während gleichzeitig Vietnam eskaliert.'
  },
  {
    id: 'phase5',
    shortLabel: 'Phase 5',
    years: '1975–1985',
    title: 'Neue Konfrontation',
    subtitle: 'Afghanistan, NATO-Doppelbeschluss und „Zweiter Kalter Krieg“',
    color: '#ea580c',
    badgeBg: 'bg-orange-100 text-orange-900',
    borderColor: 'border-orange-500',
    summary: '1979 bricht die Entspannung ab: Sowjetische Truppen in Afghanistan, SS-20-Raketen, Pershing II und Reagans Hochrüstung schüren neue Kriegsangst.'
  },
  {
    id: 'phase6',
    shortLabel: 'Phase 6',
    years: '1985–1991',
    title: 'Reformen & Ende',
    subtitle: 'Gorbatschow, INF-Vertrag, Mauerfall und Zerfall der UdSSR',
    color: '#059669',
    badgeBg: 'bg-emerald-100 text-emerald-900',
    borderColor: 'border-emerald-500',
    summary: 'Wirtschaftliche Erschöpfung der UdSSR, Glasnost & Perestroika sowie die friedlichen Revolutionen 1989 beenden die bipolare Weltordnung.'
  }
];

export const CATEGORY_LABELS: Record<EventCategory, { label: string; colorClass: string }> = {
  crises: { label: 'Politische Krisen', colorClass: 'bg-red-100 text-red-800 border-red-200' },
  proxy: { label: 'Stellvertreterkriege', colorClass: 'bg-orange-100 text-orange-800 border-orange-200' },
  arms: { label: 'Wettrüsten & Atompolitik', colorClass: 'bg-purple-100 text-purple-800 border-purple-200' },
  germany: { label: 'Deutschland & Berlin', colorClass: 'bg-amber-100 text-amber-900 border-amber-200' },
  detente: { label: 'Entspannungspolitik', colorClass: 'bg-teal-100 text-teal-800 border-teal-200' },
  treaties: { label: 'Verträge & Organisationen', colorClass: 'bg-blue-100 text-blue-800 border-blue-200' },
  end: { label: 'Ende des Kalten Krieges', colorClass: 'bg-emerald-100 text-emerald-800 border-emerald-200' }
};

export const GLOSSARY_POPUPS: Record<string, GlossaryTerm> = {
  Containment: {
    term: 'Containment (Eindämmung)',
    shortDef: 'US-Strategie ab 1947: Den Kommunismus nicht direkt angreifen, aber jede weitere Ausbreitung stoppen.',
    example: 'Truman-Doktrin (1947), Marshallplan, Eingreifen in Korea und Vietnam.'
  },
  'Stellvertreterkrieg': {
    term: 'Stellvertreterkrieg',
    shortDef: 'Ein Krieg in einem Drittland, bei dem USA und UdSSR gegnerische Parteien unterstützen, ohne direkt gegeneinander zu kämpfen.',
    example: 'Koreakrieg (1950–53), Vietnamkrieg (1955–75), Afghanistan-Krieg (1979–89).'
  },
  'MAD': {
    term: 'MAD (Mutual Assured Destruction)',
    shortDef: 'Wechselseitig zugesicherte Vernichtung: Wer zuerst mit Atomwaffen angreift, wird durch den Zweitschlag garantiert selbst vernichtet.',
    example: 'Das „Gleichgewicht des Schreckens“ ab den 1950er/60er-Jahren.'
  },
  'Breschnew-Doktrin': {
    term: 'Breschnew-Doktrin (1968)',
    shortDef: 'Sowjetischer Grundsatz der „begrenzten Souveränität“: Kein Ostblockstaat darf den Sozialismus verlassen – sonst greift der Warschauer Pakt militärisch ein.',
    example: 'Niederschlagung des Prager Frühlings (1968); aufgegeben unter Gorbatschow (1987/88).'
  },
  'Domino-Theorie': {
    term: 'Domino-Theorie',
    shortDef: 'US-Befürchtung: Fällt ein Staat an den Kommunismus, fallen die Nachbarstaaten wie Dominosteine hinterher.',
    example: 'Hauptbegründung der USA für den Kriegseintritt in Vietnam.'
  },
  'Satellitenstaaten': {
    term: 'Satellitenstaaten',
    shortDef: 'Formell unabhängige Staaten in Osteuropa, die politisch, wirtschaftlich und militärisch von Moskau gesteuert wurden.',
    example: 'DDR, Polen, Ungarn, ČSSR, Bulgarien, Rumänien.'
  },
  'Glasnost': {
    term: 'Glasnost („Offenheit“)',
    shortDef: 'Gorbatschows Politik der Meinungs- und Pressefreiheit ab 1985/86, um Missstände in der UdSSR offen zu diskutieren.',
    example: 'Offene Debatten über Tschernobyl (1986) und Stalins Verbrechen.'
  },
  'Perestroika': {
    term: 'Perestroika („Umbau“)',
    shortDef: 'Gorbatschows Reformprogramm ab 1985 zur Modernisierung der ineffizienten sowjetischen Planwirtschaft und Politik.',
    example: 'Zulassung privater Kleinbetriebe und mehr Eigenverantwortung.'
  },
  'Eiserner Vorhang': {
    term: 'Eiserner Vorhang',
    shortDef: 'Von Winston Churchill (1946) geprägtes Bild für die politisch und militärisch abgeriegelte Grenze zwischen West- und Osteuropa.',
    example: 'Innerdeutsche Grenze und Berliner Mauer.'
  },
  'Zwei-Lager-Theorie': {
    term: 'Zwei-Lager-Theorie (1947)',
    shortDef: 'Sowjetische Antwort auf die Truman-Doktrin (Andrei Schdanow): Die Welt sei unversöhnlich in ein „imperialistisches“ (USA) und ein „antiimperialistisches“ (UdSSR) Lager geteilt.',
    example: 'Gründung der Kominform im September 1947.'
  }
};

export interface SystemComparisonRow {
  dimension: string;
  usa: string;
  ussr: string;
  nuance: string;
}

export const SYSTEM_COMPARISON: SystemComparisonRow[] = [
  {
    dimension: 'Politisches System',
    usa: 'Repräsentative Mehrparteiendemokratie, freie Wahlen, Gewaltenteilung, Grund- und Freiheitsrechte',
    ussr: 'Kommunistische Einparteiendiktatur (KPdSU), „demokratischer Zentralismus“, keine freien Wahlen, Geheimpolizei',
    nuance: 'Auch die USA hatten innenpolitische Defizite (z. B. Rassentrennung bis in die 1960er, McCarthy-Ära) und stützten im Ausland teils antikommunistische Diktaturen.'
  },
  {
    dimension: 'Wirtschaftssystem',
    usa: 'Kapitalismus / freie Marktwirtschaft: Privateigentum, freier Wettbewerb, Welthandel („Open Door Policy“)',
    ussr: 'Sozialistische Planwirtschaft (Zentralverwaltungswirtschaft): Verstaatlichung, Fünfjahrespläne, Kollektivierung',
    nuance: 'Westeuropa entwickelte oft eine „Soziale Marktwirtschaft“ (BRD) mit starkem Sozialstaat – kein reiner US-Kapitalismus.'
  },
  {
    dimension: 'Ideologie & Weltbild',
    usa: 'Liberalismus, individuelle Freiheit, „One World“-Anspruch, Antikommunismus',
    ussr: 'Marxismus-Leninismus, Klassenkampf, historisch notwendiger Sieg des Sozialismus',
    nuance: 'Beide Supermächte hatten einen universellen Sendungsanspruch – sie hielten ihr eigenes Modell für das weltweit richtige.'
  },
  {
    dimension: 'Militärbündnis',
    usa: 'NATO (ab 4. April 1949) – freiwilliger Beitritt souveräner westlicher Staaten',
    ussr: 'Warschauer Pakt (ab 14. Mai 1955) – von Moskau dominiert, diente auch zur Disziplinierung nach innen',
    nuance: 'Wichtiger Unterschied: Frankreich konnte 1966 die NATO-Militärintegration verlassen – als Ungarn 1956 den Warschauer Pakt verlassen wollte, rollten Panzer.'
  },
  {
    dimension: 'Wirtschaftsbündnis',
    usa: 'Marshallplan / ERP (1947/48), OEEC, später westeuropäische Integration (EWG)',
    ussr: 'RGW / COMECON (ab 1949) – zentrale Arbeitsteilung zugunsten der UdSSR',
    nuance: 'Der Marshallplan diente zugleich dem europäischen Wiederaufbau und US-Wirtschaftsinteressen (Absatzmärkte).'
  },
  {
    dimension: 'Außenpolitische Doktrin',
    usa: 'Truman-Doktrin & Containment (1947), später Domino-Theorie & Politik der Stärke',
    ussr: 'Zwei-Lager-Theorie (1947), später „friedliche Koexistenz“ (1956) & Breschnew-Doktrin (1968)',
    nuance: 'Beide Seiten deuteten Schritte der Gegenseite oft als Offensive, obwohl sie teils aus Sicherheitsangst handelten (Wilfried Loth).'
  }
];

export const XP_LEVELS = [
  { level: 1, title: 'Anfänger', minXp: 0, badge: '🌱' },
  { level: 2, title: 'Kenner des Kalten Krieges', minXp: 150, badge: '📘' },
  { level: 3, title: 'Historischer Analyst', minXp: 350, badge: '🧭' },
  { level: 4, title: 'Prüfungsexperte', minXp: 600, badge: '🏆' }
];
