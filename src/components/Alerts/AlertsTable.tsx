import { useState, useMemo } from 'react';
import type { Alert, AlertFilters } from '../../types';
import { SeverityBadge } from '../common/SeverityBadge';
import { StatusBadge } from '../common/StatusBadge';
import { formatDateTime } from '../../utils/format';

interface Props {
  alerts: Alert[];
  onSelect: (alert: Alert) => void;
}

export function AlertsTable({ alerts, onSelect }: Props) {
  const [filters, setFilters] = useState<AlertFilters>({ severity: '', status: '', search: '' });

  const filtered = useMemo(() => {
    return alerts.filter(a => {
      if (filters.severity && a.severity !== filters.severity) return false;
      if (filters.status && a.status !== filters.status) return false;
      if (filters.search) {
        const s = filters.search.toLowerCase();
        return a.title.toLowerCase().includes(s) || a.rule_name.toLowerCase().includes(s) || a.host.toLowerCase().includes(s) || a.description.toLowerCase().includes(s);
      }
      return true;
    });
  }, [alerts, filters]);

  return (
    <div style={{
      backgroundColor: '#13131f',
      borderRadius: 10,
      border: '1px solid rgba(0,255,65,0.1)',
      padding: 20,
    }}>
      <div style={{ display: 'flex', gap: 12, marginBottom: 20, flexWrap: 'wrap', alignItems: 'center' }}>
        <input
          placeholder="Search alerts..."
          value={filters.search}
          onChange={e => setFilters(f => ({ ...f, search: e.target.value }))}
          style={inputStyle}
        />
        <select value={filters.severity} onChange={e => setFilters(f => ({ ...f, severity: e.target.value as AlertFilters['severity'] }))} style={selectStyle}>
          <option value="">All Severities</option>
          <option value="info">Info</option>
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
          <option value="critical">Critical</option>
        </select>
        <select value={filters.status} onChange={e => setFilters(f => ({ ...f, status: e.target.value as AlertFilters['status'] }))} style={selectStyle}>
          <option value="">All Statuses</option>
          <option value="new">New</option>
          <option value="in_progress">In Progress</option>
          <option value="resolved">Resolved</option>
          <option value="dismissed">Dismissed</option>
        </select>
        <span style={{ fontSize: 12, color: '#555', marginLeft: 'auto' }}>{filtered.length} alerts</span>
      </div>

      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
          <thead>
            <tr style={{ borderBottom: '1px solid rgba(0,255,65,0.08)' }}>
              <th style={th}>Severity</th>
              <th style={th}>Rule</th>
              <th style={th}>Title</th>
              <th style={th}>Host</th>
              <th style={th}>Status</th>
              <th style={th}>Timestamp</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(a => (
              <tr key={a.id}
                onClick={() => onSelect(a)}
                style={{
                  borderBottom: '1px solid rgba(255,255,255,0.03)',
                  cursor: 'pointer',
                  transition: 'background 0.15s',
                }}
                onMouseEnter={e => e.currentTarget.style.backgroundColor = 'rgba(0,255,65,0.03)'}
                onMouseLeave={e => e.currentTarget.style.backgroundColor = 'transparent'}
              >
                <td style={td}><SeverityBadge severity={a.severity} /></td>
                <td style={{ ...td, color: '#aaa' }}>{a.rule_name}</td>
                <td style={{ ...td, color: '#ccc' }}>{a.title}</td>
                <td style={{ ...td, color: '#888' }}>{a.host}</td>
                <td style={td}><StatusBadge status={a.status} /></td>
                <td style={{ ...td, color: '#666', fontSize: 12, whiteSpace: 'nowrap' }}>{formatDateTime(a.timestamp)}</td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={6} style={{ textAlign: 'center', padding: 40, color: '#555' }}>No alerts match your filters</td>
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
  minWidth: 220,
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
  padding: '10px 12px',
};
