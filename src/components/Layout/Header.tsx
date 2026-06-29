import { useTheme } from '../../context/ThemeContext';
import { useLocation } from 'react-router-dom';

const pageTitles: Record<string, string> = {
  '/': 'Dashboard',
  '/alerts': 'Alerts',
  '/events': 'Events',
  '/threats': 'Threats',
  '/settings': 'Settings',
};

export function Header() {
  const { dark, toggle } = useTheme();
  const loc = useLocation();
  const title = pageTitles[loc.pathname] || 'Page';

  return (
    <header style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '12px 32px',
      backgroundColor: '#0d0d18',
      borderBottom: '1px solid rgba(0,255,65,0.1)',
      minHeight: 56,
    }}>
      <h1 style={{
        margin: 0,
        fontSize: 20,
        fontWeight: 500,
        color: '#e0e0e0',
      }}>{title}</h1>

      <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
        <span style={{
          display: 'flex',
          alignItems: 'center',
          gap: 6,
          fontSize: 12,
          color: '#00ff41',
          padding: '4px 12px',
          borderRadius: 4,
          border: '1px solid rgba(0,255,65,0.2)',
        }}>
          <span style={{
            width: 6,
            height: 6,
            borderRadius: '50%',
            backgroundColor: '#00ff41',
            boxShadow: '0 0 8px #00ff41',
          }} />
          System Online
        </span>

        <button
          onClick={toggle}
          title="Toggle theme"
          style={{
            background: 'rgba(0,255,65,0.08)',
            border: '1px solid rgba(0,255,65,0.2)',
            borderRadius: 6,
            padding: '6px 12px',
            cursor: 'pointer',
            fontSize: 16,
            color: '#00ff41',
            fontFamily: 'inherit',
          }}
        >
          {dark ? '☀' : '☾'}
        </button>
      </div>
    </header>
  );
}
