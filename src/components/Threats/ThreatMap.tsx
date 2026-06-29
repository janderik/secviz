import type { SecurityEvent } from '../../types';
import { WorldMap } from '../Charts/WorldMap';

interface Props {
  events: SecurityEvent[];
}

export function ThreatMap({ events }: Props) {
  return (
    <div style={{
      backgroundColor: '#13131f',
      borderRadius: 10,
      border: '1px solid rgba(0,255,65,0.1)',
      padding: 20,
    }}>
      <h3 style={{ margin: '0 0 16px', fontSize: 14, fontWeight: 500, color: '#aaa' }}>Threat Origin Map</h3>
      <WorldMap events={events} />
      <p style={{ fontSize: 11, color: '#555', marginTop: 12, textAlign: 'center' }}>
        Geographic distribution of threat sources based on source IP geolocation
      </p>
    </div>
  );
}
