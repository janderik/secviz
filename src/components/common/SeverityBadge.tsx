import { SEVERITY_COLORS } from '../../utils/constants';
import type { Severity } from '../../types';

interface Props {
  severity: Severity;
}

export function SeverityBadge({ severity }: Props) {
  const color = SEVERITY_COLORS[severity] || '#888';
  return (
    <span style={{
      display: 'inline-flex',
      alignItems: 'center',
      gap: 6,
      padding: '2px 10px',
      borderRadius: 4,
      fontSize: 12,
      fontWeight: 600,
      color,
      border: `1px solid ${color}44`,
      backgroundColor: `${color}15`,
      textTransform: 'uppercase',
      letterSpacing: '0.5px',
    }}>
      {severity}
    </span>
  );
}
