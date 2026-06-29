import { useState } from 'react';
import { useApi } from '../hooks/useApi';
import { fetchAlerts } from '../api/client';
import { AlertsTable } from '../components/Alerts/AlertsTable';
import { AlertDetail } from '../components/Alerts/AlertDetail';
import { LoadingSpinner } from '../components/common/LoadingSpinner';
import type { Alert } from '../types';

export function AlertsPage() {
  const { data: alerts, loading, error } = useApi(fetchAlerts);
  const [selected, setSelected] = useState<Alert | null>(null);

  if (loading) return <LoadingSpinner text="Loading alerts..." />;
  if (error) return <div style={{ color: '#ff3355', padding: 40 }}>Error: {error}</div>;
  if (!alerts) return null;

  return (
    <div>
      <AlertsTable alerts={alerts} onSelect={setSelected} />
      {selected && <AlertDetail alert={selected} onClose={() => setSelected(null)} />}
    </div>
  );
}
