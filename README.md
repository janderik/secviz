# SecViz - Security Dashboard

A professional security dashboard for visualizing security events, alerts, and threats.

## Features

- **Dashboard**: Overview with stat cards, events timeline, alerts by severity, threat types distribution, recent alerts, and activity feed
- **Alerts**: Searchable/filterable alerts table with detail modal
- **Events**: Filterable events table with source, type, and severity filters
- **Threats**: Threat overview with summary stats and world map visualization
- **Settings**: Theme toggle and API connection configuration
- **Real-time**: WebSocket support for live updates
- **Dark Theme**: Cyber-security inspired dark theme with green/cyan accents
- **Responsive**: Works on desktop and tablet

## Tech Stack

- React 18
- TypeScript
- Vite
- Recharts
- React Router v6

## Getting Started

```bash
npm install
npm run dev
```

Open http://localhost:3000/secviz in your browser.

## Build

```bash
npm run build
npm run preview
```

## Docker

```bash
docker compose up -d
```

## API Configuration

By default, SecViz works standalone with built-in mock data (1000 events, 50 alerts, 20 threats).

To connect to real backends, configure the API URLs in Settings or via environment variables:

- `VITE_SENTINEL_EYE_API` - SentinelEye API endpoint
- `VITE_THREAT_PULSE_API` - ThreatPulse API endpoint
- `VITE_WS_URL` - WebSocket URL for real-time updates

## Project Structure

```
src/
├── api/          # API client with mock data fallback
├── components/   # UI components
│   ├── Alerts/
│   ├── Charts/
│   ├── common/
│   ├── Dashboard/
│   ├── Events/
│   ├── Layout/
│   └── Threats/
├── context/      # Theme context
├── hooks/        # Custom hooks (useApi, useWebSocket)
├── pages/        # Page components
├── types/        # TypeScript interfaces
└── utils/        # Formatters and constants
```

## License

MIT
