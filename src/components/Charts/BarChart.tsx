import { BarChart as RechartsBar, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { SEVERITY_COLORS } from '../../utils/constants';

interface Props {
  data: { severity: string; count: number }[];
  title?: string;
}

export function BarChart({ data, title }: Props) {
  return (
    <div style={{ width: '100%', height: '100%' }}>
      {title && <h3 style={{ margin: '0 0 16px', fontSize: 14, fontWeight: 500, color: '#aaa' }}>{title}</h3>}
      <ResponsiveContainer width="100%" height={title ? 200 : 250}>
        <RechartsBar data={data} margin={{ top: 5, right: 10, left: -10, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
          <XAxis
            dataKey="severity"
            tick={{ fill: '#555', fontSize: 11 }}
            axisLine={{ stroke: 'rgba(255,255,255,0.08)' }}
            tickLine={false}
          />
          <YAxis
            tick={{ fill: '#555', fontSize: 11 }}
            axisLine={false}
            tickLine={false}
            allowDecimals={false}
          />
          <Tooltip
            contentStyle={{
              background: '#13131f',
              border: '1px solid rgba(0,255,65,0.2)',
              borderRadius: 8,
              fontSize: 12,
              color: '#ccc',
            }}
          />
          <Bar dataKey="count" radius={[4, 4, 0, 0]} maxBarSize={50}>
            {data.map(entry => (
              <Cell key={entry.severity} fill={SEVERITY_COLORS[entry.severity] || '#555'} fillOpacity={0.8} />
            ))}
          </Bar>
        </RechartsBar>
      </ResponsiveContainer>
    </div>
  );
}
