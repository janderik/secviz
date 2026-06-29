import type { SecurityEvent } from '../../types';
import { SeverityBadge } from '../common/SeverityBadge';
import { formatDateTime } from '../../utils/format';

interface Props {
  event: SecurityEvent;
  onClose: () => void;
}

export function EventDetail({ event, onClose }: Props) {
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
        maxWidth: 560,
        width: '100%',
        boxShadow: '0 0 40px rgba(0,0,0,0.5)',
      }} onClick={e => e.stopPropagation()}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 20 }}>
          <div>
            <h2 style={{ margin: '0 0 4px', fontSize: 18, color: '#e0e0e0' }}>{event.event_type}</h2>
            <span style={{ fontSize: 12, color: '#666' }}>{event.id} &middot; {event.source}</span>
          </div>
          <button onClick={onClose} style={{
            background: 'none', border: 'none', color: '#666', fontSize: 24, cursor: 'pointer', padding: '0 4px',
          }}>×</button>
        </div>

        <div style={{ marginBottom: 20 }}>
          <SeverityBadge severity={event.severity} />
        </div>

        <div style={{
          background: '#0a0a0f',
          borderRadius: 8,
          padding: 16,
          marginBottom: 20,
          fontSize: 13,
          color: '#aaa',
          lineHeight: 1.6,
          fontFamily: 'monospace',
          wordBreak: 'break-word',
        }}>
          {event.message}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
          <DetailItem label="Source IP" value={event.source_ip} />
          <DetailItem label="Host" value={event.host} />
          <DetailItem label="Event Type" value={event.event_type} />
          <DetailItem label="Timestamp" value={formatDateTime(event.timestamp)} />
        </div>
      </div>
    </div>
  );
}

function DetailItem({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div style={{ fontSize: 11, color: '#555', marginBottom: 2 }}>{label}</div>
      <div style={{ fontSize: 13, color: '#ccc', fontFamily: 'monospace' }}>{value}</div>
    </div>
  );
}
