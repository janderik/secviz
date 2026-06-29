import { useState, useMemo } from 'react';
import type { SecurityEvent, EventFilters } from '../../types';
import { SeverityBadge } from '../common/SeverityBadge';
import { formatDateTime } from '../../utils/format';

interface Props {
  events: SecurityEvent[];
  onSelect: (event: SecurityEvent) => void;
}

export function EventsTable({ events, onSelect }: Props) {
  const [filters, setFilters] = useState<EventFilters>({ source: '', event_type: '', severity: '', search: '' });

  const sources = useMemo(() => [...new Set(events.map(e => e.source))], [events]);
  const eventTypes = useMemo(() => [...new Set(events.map(e => e.event_type))], [events]);

  const filtered = useMemo(() => {
    return events.filter(e => {
      if (filters.source && e.source !== filters.source) return false;
      if (filters.event_type && e.event_type !== filters.event_type) return false;
      if (filters.severity && e.severity !== filters.severity) return false;
      if (filters.search) {
        const s = filters.search.toLowerCase();
        return e.message.toLowerCase().includes(s) || e.host.toLowerCase().includes(s) || e.source_ip.toLowerCase().includes(s) || e.id.toLowerCase().includes(s);
      }
      return true;
    });
  }, [events, filters]);

  return (
    <div style={{
      backgroundColor: '#13131f',
      borderRadius: 10,
      border: '1px solid rgba(0,255,65,0.1)',
      padding: 20,
    }}>
      <div style={{ display: 'flex', gap: 12, marginBottom: 20, flexWrap: 'wrap', alignItems: 'center' }}>
        <input
          placeholder="Search events..."
          value={filters.search}
          onChange={e => setFilters(f => ({ ...f, search: e.target.value }))}
          style={inputStyle}
        />
        <select value={filters.source} onChange={e => setFilters(f => ({ ...f, source: e.target.value }))} style={selectStyle}>
          <option value="">All Sources</option>
          {sources.map(s => <option key={s} value={s}>{s}</option>)}
        </select>
        <select value={filters.event_type} onChange={e => setFilters(f => ({ ...f, event_type: e.target.value }))} style={selectStyle}>
          <option value="">All Types</option>
          {eventTypes.map(t => <option key={t} value={t}>{t}</option>)}
        </select>
        <select value={filters.severity} onChange={e => setFilters(f => ({ ...f, severity: e.target.value as EventFilters['severity'] }))} style={selectStyle}>
          <option value="">All Severities</option>
          <option value="info">Info</option>
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
          <option value="critical">Critical</option>
        </select>
        <span style={{ fontSize: 12, color: '#555', marginLeft: 'auto' }}>{filtered.length} events</span>
      </div>

      <div style={{ overflowX: 'auto', maxHeight: 600, overflowY: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
          <thead>
            <tr style={{ borderBottom: '1px solid rgba(0,255,65,0.08)', position: 'sticky', top: 0, backgroundColor: '#13131f' }}>
              <th style={th}>Timestamp</th>
              <th style={th}>Source</th>
              <th style={th}>Type</th>
              <th style={th}>Severity</th>
              <th style={th}>Host</th>
              <th style={th}>Message</th>
            </tr>
          </thead>
          <tbody>
            {filtered.slice(0, 200).map(e => (
              <tr key={e.id}
                onClick={() => onSelect(e)}
                style={{
                  borderBottom: '1px solid rgba(255,255,255,0.03)',
                  cursor: 'pointer',
                  transition: 'background 0.15s',
                }}
                onMouseEnter={e2 => e2.currentTarget.style.backgroundColor = 'rgba(0,255,65,0.03)'}
                onMouseLeave={e2 => e2.currentTarget.style.backgroundColor = 'transparent'}
              >
                <td style={{ ...td, color: '#666', fontSize: 12, whiteSpace: 'nowrap' }}>{formatDateTime(e.timestamp)}</td>
                <td style={{ ...td, color: '#aaa' }}>{e.source}</td>
                <td style={{ ...td, color: '#0affed' }}>{e.event_type}</td>
                <td style={td}><SeverityBadge severity={e.severity} /></td>
                <td style={{ ...td, color: '#888' }}>{e.host}</td>
                <td style={{ ...td, color: '#999', maxWidth: 300, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{e.message}</td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={6} style={{ textAlign: 'center', padding: 40, color: '#555' }}>No events match your filters</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

const inputStyle: React.CSSProperties = {
  padding: '8px 14px',
  background: '#0a0a0f',
  border: '1px solid rgba(0,255,65,0.2)',
  borderRadius: 6,
  color: '#ccc',
  fontSize: 13,
  fontFamily: 'inherit',
  minWidth: 200,
  outline: 'none',
};

const selectStyle: React.CSSProperties = {
  padding: '8px 14px',
  background: '#0a0a0f',
  border: '1px solid rgba(0,255,65,0.2)',
  borderRadius: 6,
  color: '#ccc',
  fontSize: 13,
  fontFamily: 'inherit',
  outline: 'none',
  cursor: 'pointer',
};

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
  padding: '8px 12px',
};
