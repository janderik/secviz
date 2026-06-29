import { useState } from 'react';
import { useApi } from '../hooks/useApi';
import { fetchEvents } from '../api/client';
import { EventsTable } from '../components/Events/EventsTable';
import { EventDetail } from '../components/Events/EventDetail';
import { LoadingSpinner } from '../components/common/LoadingSpinner';
import type { SecurityEvent } from '../types';

export function EventsPage() {
  const { data: events, loading, error } = useApi(fetchEvents);
  const [selected, setSelected] = useState<SecurityEvent | null>(null);

  if (loading) return <LoadingSpinner text="Loading events..." />;
  if (error) return <div style={{ color: '#ff3355', padding: 40 }}>Error: {error}</div>;
  if (!events) return null;

  return (
    <div>
      <EventsTable events={events} onSelect={setSelected} />
      {selected && <EventDetail event={selected} onClose={() => setSelected(null)} />}
    </div>
  );
}
