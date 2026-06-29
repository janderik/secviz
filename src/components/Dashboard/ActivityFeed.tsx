import type { DashboardStats } from '../../types';
import { timeAgo } from '../../utils/format';

interface Props {
  activity: DashboardStats['activity'];
}

const typeColors: Record<string, string> = {
  alert: '#ff3355',
  event: '#0affed',
  threat: '#ffaa00',
};

const typeIcons: Record<string, string> = {
  alert: '⚠',
  event: '▶',
  threat: '☠',
};

export function ActivityFeed({ activity }: Props) {
  return (
    <div style={{
      backgroundColor: '#13131f',
      borderRadius: 10,
      border: '1px solid rgba(0,255,65,0.1)',
      padding: 20,
    }}>
      <h3 style={{ margin: '0 0 16px', fontSize: 14, fontWeight: 500, color: '#aaa' }}>Activity Feed</h3>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        {activity.slice(0, 12).map((a, i) => (
          <div key={i} style={{
            display: 'flex',
            alignItems: 'flex-start',
            gap: 12,
            padding: '8px 0',
            borderBottom: '1px solid rgba(255,255,255,0.03)',
          }}>
            <span style={{ color: typeColors[a.type], fontSize: 14, marginTop: 1 }}>{typeIcons[a.type]}</span>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 13, color: '#bbb', lineHeight: 1.4 }}>{a.message}</div>
              <div style={{ fontSize: 11, color: '#555', marginTop: 2 }}>{timeAgo(a.time)}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
