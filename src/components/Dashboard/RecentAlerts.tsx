import type { Alert } from '../../types';
import { SeverityBadge } from '../common/SeverityBadge';
import { StatusBadge } from '../common/StatusBadge';
import { formatDateTime } from '../../utils/format';

interface Props {
  alerts: Alert[];
}

export function RecentAlerts({ alerts }: Props) {
  return (
    <div style={{
      backgroundColor: '#13131f',
      borderRadius: 10,
      border: '1px solid rgba(0,255,65,0.1)',
      padding: 20,
    }}>
      <h3 style={{ margin: '0 0 16px', fontSize: 14, fontWeight: 500, color: '#aaa' }}>Recent Alerts</h3>
      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
          <thead>
            <tr style={{ borderBottom: '1px solid rgba(0,255,65,0.08)' }}>
              <th style={th}>Severity</th>
              <th style={th}>Title</th>
              <th style={th}>Host</th>
              <th style={th}>Status</th>
              <th style={th}>Time</th>
            </tr>
          </thead>
          <tbody>
            {alerts.map(a => (
              <tr key={a.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.03)' }}>
                <td style={td}><SeverityBadge severity={a.severity} /></td>
                <td style={{ ...td, color: '#ccc' }}>{a.title}</td>
                <td style={{ ...td, color: '#888' }}>{a.host}</td>
                <td style={td}><StatusBadge status={a.status} /></td>
                <td style={{ ...td, color: '#666', fontSize: 12, whiteSpace: 'nowrap' }}>{formatDateTime(a.timestamp)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

const th: React.CSSProperties = {
  padding: '8px 12px',
  textAlign: 'left',
  fontWeight: 500,
  color: '#666',
  fontSize: 11,
  textTransform: 'uppercase',
  letterSpacing: '0.5px',
};

const td: React.CSSProperties = {
  padding: '10px 12px',
};
