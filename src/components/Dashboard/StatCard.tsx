import { formatNumber } from '../../utils/format';

interface Props {
  title: string;
  value: number;
  subtitle?: string;
  color?: string;
  icon?: string;
}

export function StatCard({ title, value, subtitle, color = '#00ff41', icon }: Props) {
  return (
    <div style={{
      backgroundColor: '#13131f',
      borderRadius: 10,
      border: '1px solid rgba(0,255,65,0.1)',
      padding: '20px 24px',
      display: 'flex',
      flexDirection: 'column',
      gap: 8,
      transition: 'border-color 0.2s, box-shadow 0.2s',
    }}
      onMouseEnter={e => {
        e.currentTarget.style.borderColor = 'rgba(0,255,65,0.3)';
        e.currentTarget.style.boxShadow = '0 0 20px rgba(0,255,65,0.05)';
      }}
      onMouseLeave={e => {
        e.currentTarget.style.borderColor = 'rgba(0,255,65,0.1)';
        e.currentTarget.style.boxShadow = 'none';
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <span style={{ fontSize: 12, color: '#666', textTransform: 'uppercase', letterSpacing: '0.5px' }}>{title}</span>
        {icon && <span style={{ fontSize: 20, opacity: 0.4 }}>{icon}</span>}
      </div>
      <div style={{ fontSize: 32, fontWeight: 700, color, fontVariantNumeric: 'tabular-nums', letterSpacing: '-1px' }}>
        {formatNumber(value)}
      </div>
      {subtitle && <div style={{ fontSize: 11, color: '#555' }}>{subtitle}</div>}
    </div>
  );
}
