import type { Threat } from '../../types';
import { StatusBadge } from '../common/StatusBadge';
import { timeAgo } from '../../utils/format';
import { THREAT_TYPE_COLORS } from '../../utils/constants';

interface Props {
  threats: Threat[];
}

export function ThreatOverview({ threats }: Props) {
  const active = threats.filter(t => t.status === 'active').length;
  const monitoring = threats.filter(t => t.status === 'monitoring').length;
  const mitigated = threats.filter(t => t.status === 'mitigated').length;
  const avgScore = threats.length ? Math.round(threats.reduce((a, t) => a + t.score, 0) / threats.length) : 0;

  return (
    <div>
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
        gap: 12,
        marginBottom: 20,
      }}>
        <MiniStat title="Active" value={active} color="#ff3355" />
        <MiniStat title="Monitoring" value={monitoring} color="#ffaa00" />
        <MiniStat title="Mitigated" value={mitigated} color="#00ff41" />
        <MiniStat title="Avg Score" value={avgScore} color="#0affed" suffix="%" />
      </div>

      <div style={{
        backgroundColor: '#13131f',
        borderRadius: 10,
        border: '1px solid rgba(0,255,65,0.1)',
        padding: 20,
      }}>
        <h3 style={{ margin: '0 0 16px', fontSize: 14, fontWeight: 500, color: '#aaa' }}>All Threats</h3>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
            <thead>
              <tr style={{ borderBottom: '1px solid rgba(0,255,65,0.08)' }}>
                <th style={th}>Name</th>
                <th style={th}>Type</th>
                <th style={th}>Score</th>
                <th style={th}>Source</th>
                <th style={th}>IOCs</th>
                <th style={th}>Status</th>
                <th style={th}>Last Seen</th>
              </tr>
            </thead>
            <tbody>
              {threats.map(t => (
                <tr key={t.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.03)' }}>
                  <td style={{ ...td, color: '#ccc', fontWeight: 500 }}>{t.name}</td>
                  <td style={{ ...td, color: THREAT_TYPE_COLORS[t.type] || '#aaa' }}>{t.type}</td>
                  <td style={{ ...td }}>
                    <ScoreBar score={t.score} />
                  </td>
                  <td style={{ ...td, color: '#888' }}>{t.source}</td>
                  <td style={{ ...td, color: '#aaa' }}>{t.iocs}</td>
                  <td style={td}><StatusBadge status={t.status} /></td>
                  <td style={{ ...td, color: '#666', fontSize: 12, whiteSpace: 'nowrap' }}>{timeAgo(t.last_seen)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function MiniStat({ title, value, color, suffix }: { title: string; value: number; color: string; suffix?: string }) {
  return (
    <div style={{
      backgroundColor: '#13131f',
      borderRadius: 8,
      border: '1px solid rgba(0,255,65,0.1)',
      padding: '14px 18px',
      textAlign: 'center',
    }}>
      <div style={{ fontSize: 11, color: '#666', marginBottom: 4, textTransform: 'uppercase' }}>{title}</div>
      <div style={{ fontSize: 24, fontWeight: 700, color }}>{value}{suffix}</div>
    </div>
  );
}

function ScoreBar({ score }: { score: number }) {
  const color = score >= 70 ? '#ff3355' : score >= 40 ? '#ffaa00' : '#00ff41';
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
      <div style={{ flex: 1, height: 4, background: 'rgba(255,255,255,0.06)', borderRadius: 2 }}>
        <div style={{ width: `${score}%`, height: '100%', background: color, borderRadius: 2, transition: 'width 0.5s' }} />
      </div>
      <span style={{ fontSize: 12, color, fontWeight: 600, minWidth: 28, textAlign: 'right' }}>{score}</span>
    </div>
  );
}

const th: React.CSSProperties = {
  padding: '8px 12px', textAlign: 'left', fontWeight: 500, color: '#666', fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.5px',
};

const td: React.CSSProperties = {
  padding: '10px 12px',
};
