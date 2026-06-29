import { STATUS_COLORS } from '../../utils/constants';

interface Props {
  status: string;
}

export function StatusBadge({ status }: Props) {
  const color = STATUS_COLORS[status] || '#888';
  return (
    <span style={{
      display: 'inline-flex',
      alignItems: 'center',
      gap: 6,
      padding: '2px 10px',
      borderRadius: 4,
      fontSize: 12,
      fontWeight: 500,
      color,
      border: `1px solid ${color}33`,
      backgroundColor: `${color}11`,
      textTransform: 'uppercase',
      letterSpacing: '0.5px',
    }}>
      <span style={{
        width: 6,
        height: 6,
        borderRadius: '50%',
        backgroundColor: color,
        boxShadow: `0 0 6px ${color}`,
      }} />
      {status.replace('_', ' ')}
    </span>
  );
}
