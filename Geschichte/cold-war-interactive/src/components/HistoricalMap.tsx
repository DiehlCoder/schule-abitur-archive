import React from 'react';
import { MapType } from '../types';

interface HistoricalMapProps {
  mapType: MapType;
  caption?: string;
}

export const HistoricalMap: React.FC<HistoricalMapProps> = ({ mapType, caption }) => {
  if (mapType === 'none') return null;

  return (
    <div className="rounded-xl border border-slate-200 bg-slate-900 text-slate-100 overflow-hidden shadow-sm">
      <div className="p-3 bg-slate-950/60 border-b border-slate-800 flex items-center justify-between text-xs text-slate-300">
        <span className="font-semibold tracking-wide uppercase">Schematische Geschichtskarte (Offline-Archiv)</span>
        <span className="text-slate-400">Didaktische Darstellung</span>
      </div>
      <div className="p-4 flex justify-center bg-[#0f1c2e]">
        {mapType === 'germany-division' && (
          <svg viewBox="0 0 420 230" className="w-full max-w-md h-auto" role="img" aria-label="Karte Teilung Deutschlands">
            <rect width="420" height="230" fill="#0f1c2e" rx="8" />
            {/* West Germany (BRD) */}
            <path d="M90,30 L195,30 L185,115 L205,195 L100,205 L75,145 L85,85 Z" fill="#1d4ed8" fillOpacity="0.65" stroke="#93c5fd" strokeWidth="2" />
            {/* East Germany (DDR) */}
            <path d="M195,30 L290,40 L300,135 L205,195 L185,115 Z" fill="#b91c1c" fillOpacity="0.65" stroke="#fca5a5" strokeWidth="2" />
            {/* Iron Curtain Line */}
            <path d="M195,25 L185,115 L205,200" fill="none" stroke="#f59e0b" strokeWidth="4" strokeDasharray="6 4" />
            {/* Berlin Enclave */}
            <circle cx="250" cy="85" r="14" fill="#1e293b" stroke="#fbbf24" strokeWidth="2.5" />
            <path d="M250,71 A14,14 0 0,0 250,99 Z" fill="#3b82f6" />
            <path d="M250,71 A14,14 0 0,1 250,99 Z" fill="#ef4444" />
            <text x="125" y="105" fill="#fff" fontSize="14" fontWeight="bold">BRD</text>
            <text x="108" y="122" fill="#bfdbfe" fontSize="9">(Westzonen / NATO)</text>
            <text x="235" y="145" fill="#fff" fontSize="14" fontWeight="bold">DDR</text>
            <text x="215" y="160" fill="#fecaca" fontSize="9">(SBZ / Warsch. Pakt)</text>
            <text x="270" y="88" fill="#fde68a" fontSize="11" fontWeight="bold">Berlin (geteilt)</text>
            <text x="12" y="218" fill="#fbbf24" fontSize="10">— — Eiserner Vorhang / Innerdeutsche Grenze</text>
          </svg>
        )}

        {mapType === 'berlin-airlift' && (
          <svg viewBox="0 0 420 230" className="w-full max-w-md h-auto" role="img" aria-label="Karte Berliner Luftbrücke">
            <rect width="420" height="230" fill="#0f1c2e" rx="8" />
            {/* Westzones */}
            <rect x="20" y="25" width="110" height="175" rx="8" fill="#1d4ed8" fillOpacity="0.55" stroke="#60a5fa" strokeWidth="2" />
            <text x="38" y="112" fill="#fff" fontSize="12" fontWeight="bold">Westzonen</text>
            <text x="35" y="128" fill="#bfdbfe" fontSize="9">(USA / GB / FR)</text>
            {/* SBZ */}
            <rect x="135" y="25" width="265" height="175" rx="8" fill="#991b1b" fillOpacity="0.45" stroke="#f87171" strokeWidth="2" />
            <text x="310" y="185" fill="#fecaca" fontSize="11" fontWeight="bold">SBZ (UdSSR)</text>
            {/* West-Berlin */}
            <circle cx="290" cy="105" r="24" fill="#2563eb" stroke="#fbbf24" strokeWidth="3" />
            <text x="272" y="102" fill="#fff" fontSize="10" fontWeight="bold">West-</text>
            <text x="274" y="114" fill="#fff" fontSize="10" fontWeight="bold">Berlin</text>
            {/* 3 Air corridors */}
            <line x1="130" y1="55" x2="266" y2="95" stroke="#38bdf8" strokeWidth="3" strokeDasharray="5 3" />
            <line x1="130" y1="110" x2="266" y2="105" stroke="#38bdf8" strokeWidth="3" strokeDasharray="5 3" />
            <line x1="130" y1="165" x2="266" y2="115" stroke="#38bdf8" strokeWidth="3" strokeDasharray="5 3" />
            <text x="155" y="55" fill="#bae6fd" fontSize="9">Nord-Korridor (Hamburg)</text>
            <text x="155" y="100" fill="#bae6fd" fontSize="9">Mitte (Hannover)</text>
            <text x="155" y="168" fill="#bae6fd" fontSize="9">Süd-Korridor (Frankfurt)</text>
            {/* Blockade X */}
            <text x="195" y="142" fill="#fca5a5" fontSize="10" fontWeight="bold">✕ Land- & Wasserwege blockiert</text>
            <text x="20" y="218" fill="#38bdf8" fontSize="10">✈ 3 Luftkorridore der „Rosinenbomber“ (1948/49)</text>
          </svg>
        )}

        {mapType === 'nato-warsaw' && (
          <svg viewBox="0 0 420 230" className="w-full max-w-md h-auto" role="img" aria-label="Karte NATO vs Warschauer Pakt">
            <rect width="420" height="230" fill="#0f1c2e" rx="8" />
            {/* Western Europe NATO */}
            <path d="M35,55 L195,45 L205,180 L45,195 Z" fill="#1d4ed8" fillOpacity="0.6" stroke="#93c5fd" strokeWidth="2" />
            <text x="72" y="105" fill="#fff" fontSize="15" fontWeight="bold">NATO</text>
            <text x="58" y="122" fill="#bfdbfe" fontSize="10">USA + Westeuropa</text>
            <text x="68" y="136" fill="#bfdbfe" fontSize="9">(ab 1949; BRD 1955)</text>
            {/* Eastern Europe Warsaw Pact */}
            <path d="M210,45 L390,35 L390,185 L215,180 Z" fill="#b91c1c" fillOpacity="0.6" stroke="#fca5a5" strokeWidth="2" />
            <text x="238" y="105" fill="#fff" fontSize="14" fontWeight="bold">Warschauer Pakt</text>
            <text x="242" y="122" fill="#fecaca" fontSize="10">UdSSR + Satellitenstaaten</text>
            <text x="268" y="136" fill="#fecaca" fontSize="9">(1955–1991)</text>
            {/* Iron Curtain */}
            <line x1="202" y1="30" x2="210" y2="195" stroke="#f59e0b" strokeWidth="4" strokeDasharray="6 4" />
            <text x="152" y="215" fill="#fbbf24" fontSize="10" fontWeight="bold">Eiserner Vorhang mitten durch Europa</text>
          </svg>
        )}

        {mapType === 'korea' && (
          <svg viewBox="0 0 420 230" className="w-full max-w-md h-auto" role="img" aria-label="Karte Koreakrieg">
            <rect width="420" height="230" fill="#0f1c2e" rx="8" />
            {/* China/USSR north */}
            <rect x="60" y="15" width="300" height="38" rx="6" fill="#7f1d1d" fillOpacity="0.7" />
            <text x="135" y="39" fill="#fecaca" fontSize="11" fontWeight="bold">China & UdSSR (Unterstützer)</text>
            {/* North Korea */}
            <path d="M165,58 L255,58 L245,120 L170,120 Z" fill="#dc2626" fillOpacity="0.75" stroke="#fca5a5" strokeWidth="2" />
            <text x="180" y="95" fill="#fff" fontSize="12" fontWeight="bold">Nordkorea</text>
            {/* 38th parallel */}
            <line x1="115" y1="120" x2="305" y2="120" stroke="#fbbf24" strokeWidth="3" strokeDasharray="6 3" />
            <text x="260" y="114" fill="#fde68a" fontSize="10" fontWeight="bold">38. Breitengrad</text>
            {/* South Korea */}
            <path d="M170,124 L245,124 L240,192 L180,192 Z" fill="#2563eb" fillOpacity="0.75" stroke="#93c5fd" strokeWidth="2" />
            <text x="182" y="162" fill="#fff" fontSize="12" fontWeight="bold">Südkorea</text>
            <text x="130" y="214" fill="#93c5fd" fontSize="10">USA & UN-Truppen stützen den Süden (1950–1953)</text>
          </svg>
        )}

        {mapType === 'vietnam' && (
          <svg viewBox="0 0 420 230" className="w-full max-w-md h-auto" role="img" aria-label="Karte Vietnamkrieg">
            <rect width="420" height="230" fill="#0f1c2e" rx="8" />
            {/* North Vietnam */}
            <path d="M180,25 L245,25 L235,105 L195,105 Z" fill="#dc2626" fillOpacity="0.75" stroke="#fca5a5" strokeWidth="2" />
            <text x="185" y="68" fill="#fff" fontSize="11" fontWeight="bold">Nordvietnam</text>
            <text x="185" y="82" fill="#fecaca" fontSize="8">(Ho Chi Minh)</text>
            {/* 17th parallel */}
            <line x1="140" y1="105" x2="295" y2="105" stroke="#fbbf24" strokeWidth="3" strokeDasharray="5 3" />
            <text x="248" y="100" fill="#fde68a" fontSize="9" fontWeight="bold">17. Breitengrad</text>
            {/* South Vietnam */}
            <path d="M195,108 L245,108 L250,190 L190,195 Z" fill="#2563eb" fillOpacity="0.75" stroke="#93c5fd" strokeWidth="2" />
            <text x="196" y="152" fill="#fff" fontSize="11" fontWeight="bold">Südvietnam</text>
            <text x="196" y="166" fill="#bfdbfe" fontSize="8">(USA + Verb.)</text>
            {/* Ho Chi Minh Trail */}
            <path d="M188,80 C150,110 155,155 190,175" fill="none" stroke="#f97316" strokeWidth="3" strokeDasharray="4 3" />
            <text x="58" y="135" fill="#fdba74" fontSize="9" fontWeight="bold">Ho-Chi-Minh-Pfad</text>
            <text x="62" y="148" fill="#fed7aa" fontSize="8">(Nachschub Vietcong)</text>
            <text x="85" y="216" fill="#cbd5e1" fontSize="9">Domino-Theorie → US-Kriegseintritt 1964 → Rückzug 1973 / Ende 1975</text>
          </svg>
        )}

        {mapType === 'cuba' && (
          <svg viewBox="0 0 420 230" className="w-full max-w-md h-auto" role="img" aria-label="Karte Kubakrise">
            <rect width="420" height="230" fill="#0f1c2e" rx="8" />
            {/* USA */}
            <path d="M40,20 L380,20 L380,85 L235,85 L220,120 L195,115 L185,85 L40,85 Z" fill="#1d4ed8" fillOpacity="0.65" stroke="#93c5fd" strokeWidth="2" />
            <text x="150" y="55" fill="#fff" fontSize="15" fontWeight="bold">USA (Florida)</text>
            {/* Missile range arc */}
            <circle cx="215" cy="155" r="115" fill="#ef4444" fillOpacity="0.14" stroke="#f87171" strokeWidth="1.5" strokeDasharray="5 4" />
            {/* Cuba */}
            <ellipse cx="215" cy="155" rx="58" ry="16" fill="#dc2626" stroke="#fca5a5" strokeWidth="2" />
            <text x="197" y="159" fill="#fff" fontSize="12" fontWeight="bold">KUBA</text>
            {/* Quarantine line */}
            <path d="M135,140 Q215,118 295,140" fill="none" stroke="#fbbf24" strokeWidth="3" strokeDasharray="6 3" />
            <text x="270" y="128" fill="#fde68a" fontSize="9" fontWeight="bold">US-„Quarantäne“</text>
            <text x="55" y="215" fill="#fca5a5" fontSize="10">Nur ~150 km vor Florida: Sowjetische Atomraketen (Okt. 1962) ↔ US-Raketen in Türkei</text>
          </svg>
        )}

        {mapType === 'afghanistan' && (
          <svg viewBox="0 0 420 230" className="w-full max-w-md h-auto" role="img" aria-label="Karte Afghanistan 1979">
            <rect width="420" height="230" fill="#0f1c2e" rx="8" />
            {/* USSR North */}
            <rect x="30" y="18" width="360" height="52" rx="8" fill="#b91c1c" fillOpacity="0.65" stroke="#fca5a5" strokeWidth="2" />
            <text x="148" y="49" fill="#fff" fontSize="14" fontWeight="bold">Sowjetunion (UdSSR)</text>
            {/* Invasion arrows */}
            <line x1="170" y1="70" x2="185" y2="112" stroke="#f97316" strokeWidth="4" />
            <line x1="250" y1="70" x2="235" y2="112" stroke="#f97316" strokeWidth="4" />
            {/* Afghanistan */}
            <path d="M130,115 L290,115 L275,180 L145,180 Z" fill="#d97706" fillOpacity="0.65" stroke="#fde68a" strokeWidth="2" />
            <text x="163" y="147" fill="#fff" fontSize="13" fontWeight="bold">Afghanistan</text>
            <text x="155" y="164" fill="#fef3c7" fontSize="9">(Gebirge / Guerillakrieg)</text>
            {/* Pakistan / US supply */}
            <text x="285" y="165" fill="#93c5fd" fontSize="9" fontWeight="bold">← US/Pakistan:</text>
            <text x="292" y="177" fill="#bfdbfe" fontSize="9">Waffen für Mudschaheddin</text>
            <text x="60" y="214" fill="#fed7aa" fontSize="10">Dez. 1979–1989: „Vietghanistan“ – Ende der Entspannungspolitik</text>
          </svg>
        )}
      </div>
      {caption && (
        <div className="px-4 py-2 bg-slate-950/70 text-xs text-slate-300 border-t border-slate-800">
          {caption}
        </div>
      )}
    </div>
  );
};
