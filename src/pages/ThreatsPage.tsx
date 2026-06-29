import { useApi } from '../hooks/useApi';
import { fetchThreats, fetchEvents } from '../api/client';
import { ThreatOverview } from '../components/Threats/ThreatOverview';
import { ThreatMap } from '../components/Threats/ThreatMap';
import { LoadingSpinner } from '../components/common/LoadingSpinner';

export function ThreatsPage() {
  const { data: threats, loading: tl, error: te } = useApi(fetchThreats);
  const { data: events, loading: el } = useApi(fetchEvents);

  if (tl || el) return <LoadingSpinner text="Loading threats..." />;
  if (te) return <div style={{ color: '#ff3355', padding: 40 }}>Error: {te}</div>;
  if (!threats || !events) return null;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <ThreatOverview threats={threats} />
      <ThreatMap events={events} />
    </div>
  );
}
