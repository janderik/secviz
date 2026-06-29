import type { DashboardStats } from '../../types';
import { PieChart } from '../Charts/PieChart';

interface Props {
  data: DashboardStats['threat_types'];
}

export function ThreatTypesPie({ data }: Props) {
  return (
    <div style={{
      backgroundColor: '#13131f',
      borderRadius: 10,
      border: '1px solid rgba(0,255,65,0.1)',
      padding: 20,
    }}>
      <h3 style={{ margin: '0 0 16px', fontSize: 14, fontWeight: 500, color: '#aaa' }}>Threat Types Distribution</h3>
      <PieChart data={data} />
    </div>
  );
}
