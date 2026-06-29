import { PieChart as RechartsPie, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { THREAT_TYPE_COLORS } from '../../utils/constants';

interface Props {
  data: { type: string; count: number }[];
  title?: string;
}

export function PieChart({ data, title }: Props) {
  return (
    <div style={{ width: '100%', height: '100%' }}>
      {title && <h3 style={{ margin: '0 0 16px', fontSize: 14, fontWeight: 500, color: '#aaa' }}>{title}</h3>}
      <ResponsiveContainer width="100%" height={title ? 280 : 300}>
        <RechartsPie>
          <Pie
            data={data}
            dataKey="count"
            nameKey="type"
            cx="50%"
            cy="50%"
            outerRadius={90}
            innerRadius={40}
            paddingAngle={3}
          >
            {data.map(entry => (
              <Cell key={entry.type} fill={THREAT_TYPE_COLORS[entry.type] || '#555'} fillOpacity={0.85} />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{
              background: '#13131f',
              border: '1px solid rgba(0,255,65,0.2)',
              borderRadius: 8,
              fontSize: 12,
              color: '#ccc',
            }}
          />
          <Legend
            wrapperStyle={{ fontSize: 11, color: '#888' }}
            formatter={(value: string) => (
              <span style={{ color: '#aaa' }}>{value}</span>
            )}
          />
        </RechartsPie>
      </ResponsiveContainer>
    </div>
  );
}
