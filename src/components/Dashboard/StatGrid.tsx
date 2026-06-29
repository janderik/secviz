import type { DashboardStats } from '../../types';
import { StatCard } from './StatCard';

interface Props {
  stats: DashboardStats;
}

export function StatGrid({ stats }: Props) {
  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
      gap: 16,
    }}>
      <StatCard title="Total Events" value={stats.total_events} color="#0affed" icon="▶" subtitle="Last 30 days" />
      <StatCard title="Active Alerts" value={stats.active_alerts} color="#ff3355" icon="⚠" subtitle="Requires attention" />
      <StatCard title="Active Threats" value={stats.active_threats} color="#ffaa00" icon="☠" subtitle="Ongoing campaigns" />
      <StatCard title="Monitored Hosts" value={stats.monitored_hosts} color="#00ff41" icon="◈" subtitle="All systems nominal" />
    </div>
  );
}
