import { XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from 'recharts';

interface Props {
  data: { date: string; count: number }[];
  title?: string;
  accent?: string;
}

export function LineChart({ data, title, accent = '#00ff41' }: Props) {
  return (
    <div style={{ width: '100%', height: '100%' }}>
      {title && <h3 style={{ margin: '0 0 16px', fontSize: 14, fontWeight: 500, color: '#aaa' }}>{title}</h3>}
      <ResponsiveContainer width="100%" height={title ? 200 : 250}>
        <AreaChart data={data} margin={{ top: 5, right: 10, left: -10, bottom: 5 }}>
          <defs>
            <linearGradient id={`grad-${accent}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={accent} stopOpacity={0.3} />
              <stop offset="100%" stopColor={accent} stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
          <XAxis
            dataKey="date"
            tick={{ fill: '#555', fontSize: 11 }}
            tickFormatter={(v: string) => v.slice(5)}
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
            formatter={(value: number) => [value, 'Events']}
            labelFormatter={(label: string) => `Date: ${label}`}
          />
          <Area type="monotone" dataKey="count" stroke={accent} strokeWidth={2} fill={`url(#grad-${accent})`} dot={false} activeDot={{ r: 4, fill: accent }} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
