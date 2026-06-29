import type { DashboardStats } from '../../types';
import { LineChart } from '../Charts/LineChart';

interface Props {
  data: DashboardStats['events_timeline'];
}

export function EventsTimeline({ data }: Props) {
  return (
    <Card title="Events Timeline">
      <LineChart data={data} />
    </Card>
  );
}

function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div style={{
      backgroundColor: '#13131f',
      borderRadius: 10,
      border: '1px solid rgba(0,255,65,0.1)',
      padding: 20,
    }}>
      <h3 style={{ margin: '0 0 16px', fontSize: 14, fontWeight: 500, color: '#aaa' }}>{title}</h3>
      {children}
    </div>
  );
}
