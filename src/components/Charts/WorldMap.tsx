import { formatIpGeo } from '../../utils/format';
import type { SecurityEvent } from '../../types';

interface Props {
  events: SecurityEvent[];
}

const COUNTRY_COORDS: Record<string, { x: number; y: number }> = {
  US: { x: 28, y: 38 },
  DE: { x: 52, y: 30 },
  RU: { x: 68, y: 22 },
  CN: { x: 80, y: 35 },
  GB: { x: 50, y: 25 },
  FR: { x: 50, y: 32 },
  NL: { x: 52, y: 28 },
  UA: { x: 60, y: 28 },
  IN: { x: 74, y: 42 },
  BR: { x: 40, y: 58 },
  JP: { x: 86, y: 36 },
  KR: { x: 84, y: 33 },
  NG: { x: 50, y: 48 },
  ZA: { x: 52, y: 60 },
  SG: { x: 80, y: 45 },
};

function getEventCounts(events: SecurityEvent[]): Map<string, number> {
  const counts = new Map<string, number>();
  events.forEach(e => {
    const { code } = formatIpGeo(e.source_ip);
    counts.set(code, (counts.get(code) || 0) + 1);
  });
  return counts;
}

export function WorldMap({ events }: Props) {
  const counts = getEventCounts(events);
  const maxCount = Math.max(...counts.values(), 1);

  return (
    <div style={{ width: '100%', position: 'relative' }}>
      <svg viewBox="0 0 100 65" style={{ width: '100%', height: 'auto' }}>
        <rect x="0" y="0" width="100" height="65" fill="none" />

        {/* Simplified world outlines */}
        <path d="M20 30 Q25 25 30 28 Q35 20 40 22 Q42 18 48 20 Q50 15 55 18 Q58 14 62 16 Q65 12 70 15 Q72 18 68 20 Q70 25 75 22 Q80 24 82 28 Q85 30 88 28 Q90 32 86 35 Q88 40 84 42 Q82 46 78 44 Q75 48 70 46 Q68 50 64 48 Q62 52 58 50 Q55 54 50 52 Q48 56 44 54 Q42 50 38 48 Q35 52 32 48 Q30 44 26 42 Q22 44 20 40 Q18 36 20 30 Z" fill="rgba(0,255,65,0.04)" stroke="rgba(0,255,65,0.15)" strokeWidth="0.5" />

        {/* North America */}
        <path d="M15 18 L25 15 L28 20 L30 28 L28 35 L22 38 L18 36 L15 30 Z" fill="rgba(0,255,65,0.04)" stroke="rgba(0,255,65,0.12)" strokeWidth="0.3" />
        {/* South America */}
        <path d="M22 40 L28 38 L32 44 L30 52 L26 56 L22 54 L20 48 Z" fill="rgba(0,255,65,0.04)" stroke="rgba(0,255,65,0.12)" strokeWidth="0.3" />
        {/* Europe */}
        <path d="M48 15 L55 14 L58 18 L56 24 L52 28 L48 26 L46 22 Z" fill="rgba(0,255,65,0.04)" stroke="rgba(0,255,65,0.12)" strokeWidth="0.3" />
        {/* Africa */}
        <path d="M46 30 L52 28 L56 34 L54 42 L50 48 L45 46 L44 38 Z" fill="rgba(0,255,65,0.04)" stroke="rgba(0,255,65,0.12)" strokeWidth="0.3" />
        {/* Asia */}
        <path d="M58 15 L70 12 L78 16 L82 24 L80 32 L74 36 L68 34 L62 30 L58 26 Z" fill="rgba(0,255,65,0.04)" stroke="rgba(0,255,65,0.12)" strokeWidth="0.3" />
        {/* Australia */}
        <path d="M76 48 L82 46 L86 50 L84 54 L78 55 L76 52 Z" fill="rgba(0,255,65,0.04)" stroke="rgba(0,255,65,0.12)" strokeWidth="0.3" />

        {/* Dots */}
        {Array.from(counts.entries()).map(([code, count]) => {
          const pos = COUNTRY_COORDS[code];
          if (!pos) return null;
          const radius = 2 + (count / maxCount) * 6;
          const opacity = 0.3 + (count / maxCount) * 0.7;
          return (
            <g key={code}>
              <circle cx={pos.x} cy={pos.y} r={radius} fill="#00ff41" opacity={opacity} />
              <circle cx={pos.x} cy={pos.y} r={radius + 2} fill="none" stroke="#00ff41" strokeWidth="0.5" opacity={opacity * 0.5}>
                <animate attributeName="r" from={radius} to={radius + 6} dur="2s" repeatCount="indefinite" />
                <animate attributeName="opacity" from={opacity * 0.5} to="0" dur="2s" repeatCount="indefinite" />
              </circle>
            </g>
          );
        })}

        {/* Labels */}
        {Array.from(counts.entries()).map(([code]) => {
          const pos = COUNTRY_COORDS[code];
          if (!pos) return null;
          return (
            <text key={`lbl-${code}`} x={pos.x} y={pos.y - 8} textAnchor="middle" fill="rgba(0,255,65,0.5)" fontSize="2" fontWeight="bold">
              {code}
            </text>
          );
        })}
      </svg>
    </div>
  );
}
