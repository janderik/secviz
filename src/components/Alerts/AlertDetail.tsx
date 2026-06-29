import type { Alert } from '../../types';
import { SeverityBadge } from '../common/SeverityBadge';
import { StatusBadge } from '../common/StatusBadge';
import { formatDateTime } from '../../utils/format';

interface Props {
  alert: Alert;
  onClose: () => void;
}

export function AlertDetail({ alert, onClose }: Props) {
  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      backgroundColor: 'rgba(0,0,0,0.7)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 1000,
      padding: 20,
    }} onClick={onClose}>
      <div style={{
        backgroundColor: '#13131f',
        border: '1px solid rgba(0,255,65,0.2)',
        borderRadius: 12,
        padding: 32,
        maxWidth: 600,
        width: '100%',
        maxHeight: '80vh',
        overflowY: 'auto',
        boxShadow: '0 0 40px rgba(0,0,0,0.5)',
      }} onClick={e => e.stopPropagation()}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 20 }}>
          <div>
            <h2 style={{ margin: '0 0 4px', fontSize: 18, color: '#e0e0e0' }}>{alert.title}</h2>
            <span style={{ fontSize: 12, color: '#666' }}>{alert.rule_name} &middot; {alert.id}</span>
          </div>
          <button onClick={onClose} style={{
            background: 'none',
            border: 'none',
            color: '#666',
            fontSize: 24,
            cursor: 'pointer',
            padding: '0 4px',
          }}>×</button>
        </div>

        <div style={{ display: 'flex', gap: 12, marginBottom: 20, flexWrap: 'wrap' }}>
          <SeverityBadge severity={alert.severity} />
          <StatusBadge status={alert.status} />
        </div>

        <div style={{
          background: '#0a0a0f',
          borderRadius: 8,
          padding: 16,
          marginBottom: 20,
          fontSize: 13,
          color: '#aaa',
          lineHeight: 1.6,
        }}>
          {alert.description}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 20 }}>
          <DetailItem label="Host" value={alert.host} />
          <DetailItem label="Timestamp" value={formatDateTime(alert.timestamp)} />
          <DetailItem label="Source Events" value={`${alert.source_events.length} events`} />
        </div>

        {alert.source_events.length > 0 && (
          <div>
            <h4 style={{ margin: '0 0 8px', color: '#888', fontSize: 13 }}>Source Events</h4>
            {alert.source_events.map(e => (
              <div key={e.id} style={{
                background: '#0a0a0f',
                borderRadius: 6,
                padding: '8px 12px',
                marginBottom: 6,
                fontSize: 12,
                color: '#999',
              }}>
                <span style={{ color: '#0affed' }}>{e.event_type}</span> &middot; {e.message}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function DetailItem({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div style={{ fontSize: 11, color: '#555', marginBottom: 2 }}>{label}</div>
      <div style={{ fontSize: 13, color: '#ccc' }}>{value}</div>
    </div>
  );
}
