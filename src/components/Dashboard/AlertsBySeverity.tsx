import type { DashboardStats } from '../../types';
import { BarChart } from '../Charts/BarChart';

interface Props {
  data: DashboardStats['alerts_by_severity'];
}

export function AlertsBySeverity({ data }: Props) {
  return (
    <div style={{
      backgroundColor: '#13131f',
      borderRadius: 10,
      border: '1px solid rgba(0,255,65,0.1)',
      padding: 20,
    }}>
      <h3 style={{ margin: '0 0 16px', fontSize: 14, fontWeight: 500, color: '#aaa' }}>Alerts by Severity</h3>
      <BarChart data={data} />
    </div>
  );
}
