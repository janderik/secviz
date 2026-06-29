import { useApi } from '../hooks/useApi';
import { fetchStats } from '../api/client';
import { StatGrid } from '../components/Dashboard/StatGrid';
import { EventsTimeline } from '../components/Dashboard/EventsTimeline';
import { AlertsBySeverity } from '../components/Dashboard/AlertsBySeverity';
import { ThreatTypesPie } from '../components/Dashboard/ThreatTypesPie';
import { RecentAlerts } from '../components/Dashboard/RecentAlerts';
import { ActivityFeed } from '../components/Dashboard/ActivityFeed';
import { LoadingSpinner } from '../components/common/LoadingSpinner';

export function DashboardPage() {
  const { data: stats, loading, error } = useApi(fetchStats);

  if (loading) return <LoadingSpinner text="Loading dashboard..." />;
  if (error) return <div style={{ color: '#ff3355', padding: 40 }}>Error: {error}</div>;
  if (!stats) return null;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <StatGrid stats={stats} />

      <div style={{
        display: 'grid',
        gridTemplateColumns: '2fr 1fr',
        gap: 20,
      }}>
        <EventsTimeline data={stats.events_timeline} />
        <AlertsBySeverity data={stats.alerts_by_severity} />
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: 20,
      }}>
        <ThreatTypesPie data={stats.threat_types} />
        <ActivityFeed activity={stats.activity} />
      </div>

      <RecentAlerts alerts={stats.recent_alerts} />
    </div>
  );
}
