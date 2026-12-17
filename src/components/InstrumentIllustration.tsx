import { InstrumentItem } from '../data/gamelanData';

interface InstrumentIllustrationProps {
  type: InstrumentItem['svgType'];
  className?: string;
}

export function InstrumentIllustration({ type, className = 'w-full h-full' }: InstrumentIllustrationProps) {
  switch (type) {
    case 'kenong':
      return (
        <svg viewBox="0 0 320 220" className={className} fill="none" aria-hidden="true">
          <rect width="320" height="220" fill="#F2ECE1" />
          {/* Wooden resonator box */}
          <path d="M72 128 L248 128 L234 176 L86 176 Z" fill="#4A2F1D" stroke="#2D1A0E" strokeWidth="2" />
          <rect x="82" y="122" width="156" height="10" rx="2" fill="#63412A" />
          {/* Deep bronze Kenong pot */}
          <path d="M98 122 C98 82, 222 82, 222 122 Z" fill="url(#bronzeGrad)" stroke="#78350F" strokeWidth="2" />
          <ellipse cx="160" cy="84" rx="22" ry="11" fill="#D97706" stroke="#78350F" strokeWidth="2" />
          <ellipse cx="156" cy="81" rx="8" ry="4" fill="#FDE68A" opacity="0.7" />
          {/* Beater */}
          <line x1="210" y1="54" x2="274" y2="108" stroke="#5C3A21" strokeWidth="6" strokeLinecap="round" />
          <circle cx="208" cy="52" r="10" fill="#EDE4D3" stroke="#78350F" strokeWidth="1.5" />
          <defs>
            <linearGradient id="bronzeGrad" x1="98" y1="82" x2="222" y2="122" gradientUnits="userSpaceOnUse">
              <stop stopColor="#F59E0B" />
              <stop offset="0.5" stopColor="#B45309" />
              <stop offset="1" stopColor="#78350F" />
            </linearGradient>
          </defs>
        </svg>
      );
    case 'gender':
      return (
        <svg viewBox="0 0 320 220" className={className} fill="none" aria-hidden="true">
          <rect width="320" height="220" fill="#F2ECE1" />
          {/* Teakwood frame */}
          <rect x="44" y="64" width="14" height="116" rx="3" fill="#4A2F1D" />
          <rect x="262" y="64" width="14" height="116" rx="3" fill="#4A2F1D" />
          <rect x="40" y="166" width="240" height="14" rx="3" fill="#3B2314" />
          {/* Bamboo tube resonators */}
          {Array.from({ length: 10 }).map((_, i) => {
            const x = 66 + i * 19;
            return (
              <g key={i}>
                <rect x={x} y="88" width="13" height="76" rx="2" fill="#D6C6A5" stroke="#A6926C" strokeWidth="1" />
                <rect x={x - 1} y="76" width="15" height="8" rx="1.5" fill="#B45309" stroke="#78350F" strokeWidth="1" />
              </g>
            );
          })}
          {/* Suspension cord */}
          <line x1="58" y1="80" x2="262" y2="80" stroke="#78350F" strokeWidth="1.5" strokeDasharray="3 2" />
        </svg>
      );
    case 'suling':
      return (
        <svg viewBox="0 0 320 220" className={className} fill="none" aria-hidden="true">
          <rect width="320" height="220" fill="#F2ECE1" />
          {/* Bamboo flute */}
          <g transform="rotate(-14 160 110)">
            <rect x="34" y="98" width="252" height="22" rx="4" fill="#D4B475" stroke="#855E26" strokeWidth="2" />
            {/* Rattan ring near mouthpiece */}
            <rect x="52" y="96" width="10" height="26" rx="2" fill="#78350F" />
            {/* Nodes */}
            <line x1="120" y1="98" x2="120" y2="120" stroke="#9A6B30" strokeWidth="2" />
            <line x1="210" y1="98" x2="210" y2="120" stroke="#9A6B30" strokeWidth="2" />
            {/* Finger holes */}
            {[152, 174, 196, 224, 246, 266].map((cx) => (
              <circle key={cx} cx={cx} cy="109" r="4.2" fill="#291E12" />
            ))}
          </g>
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 320 220" className={className} fill="none" aria-hidden="true">
          <rect width="320" height="220" fill="#F2ECE1" />
          {/* Carved gayor stand */}
          <path d="M70 52 L250 52 M88 52 L88 182 M232 52 L232 182" stroke="#4A2F1D" strokeWidth="10" strokeLinecap="round" />
          <path d="M68 182 L108 182 M212 182 L252 182" stroke="#3B2314" strokeWidth="8" strokeLinecap="round" />
          {/* Hanging bronze Kempul */}
          <line x1="136" y1="54" x2="144" y2="86" stroke="#991B1B" strokeWidth="3" />
          <line x1="184" y1="54" x2="176" y2="86" stroke="#991B1B" strokeWidth="3" />
          <circle cx="160" cy="118" r="46" fill="#B45309" stroke="#78350F" strokeWidth="3" />
          <circle cx="160" cy="118" r="34" fill="#D97706" opacity="0.45" />
          <circle cx="160" cy="118" r="13" fill="#F59E0B" stroke="#78350F" strokeWidth="2" />
        </svg>
      );
  }
}
