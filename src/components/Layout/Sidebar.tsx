import { NavLink } from 'react-router-dom';

const links = [
  { to: '/', label: 'Dashboard', icon: '◈' },
  { to: '/alerts', label: 'Alerts', icon: '⚠' },
  { to: '/events', label: 'Events', icon: '▶' },
  { to: '/threats', label: 'Threats', icon: '☠' },
  { to: '/settings', label: 'Settings', icon: '⚙' },
];

export function Sidebar() {
  return (
    <aside style={{
      width: 220,
      minWidth: 220,
      height: '100vh',
      backgroundColor: '#0d0d18',
      borderRight: '1px solid rgba(0,255,65,0.1)',
      display: 'flex',
      flexDirection: 'column',
      padding: '24px 0',
      position: 'sticky',
      top: 0,
    }}>
      <div style={{
        padding: '0 20px 32px',
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        borderBottom: '1px solid rgba(0,255,65,0.08)',
        marginBottom: 16,
      }}>
        <div style={{
          width: 32,
          height: 32,
          background: '#00ff41',
          borderRadius: 8,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: 16,
          fontWeight: 700,
          color: '#0a0a0f',
          boxShadow: '0 0 20px rgba(0,255,65,0.3)',
        }}>S</div>
        <div>
          <div style={{ fontWeight: 700, fontSize: 16, color: '#00ff41' }}>SecViz</div>
          <div style={{ fontSize: 10, color: '#555', letterSpacing: '1px', textTransform: 'uppercase' }}>Security Dashboard</div>
        </div>
      </div>

      <nav style={{ display: 'flex', flexDirection: 'column', gap: 2, padding: '0 8px' }}>
        {links.map(link => (
          <NavLink
            key={link.to}
            to={link.to}
            end={link.to === '/'}
            style={({ isActive }) => ({
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              padding: '10px 14px',
              borderRadius: 6,
              textDecoration: 'none',
              fontSize: 14,
              fontWeight: isActive ? 600 : 400,
              color: isActive ? '#00ff41' : '#666',
              backgroundColor: isActive ? 'rgba(0,255,65,0.08)' : 'transparent',
              borderLeft: isActive ? '2px solid #00ff41' : '2px solid transparent',
              transition: 'all 0.15s',
            })}
          >
            <span style={{ fontSize: 16, width: 20, textAlign: 'center' }}>{link.icon}</span>
            {link.label}
          </NavLink>
        ))}
      </nav>

      <div style={{
        marginTop: 'auto',
        padding: '16px 20px',
        borderTop: '1px solid rgba(0,255,65,0.08)',
        fontSize: 11,
        color: '#444',
        textAlign: 'center',
      }}>
        SecViz v1.0.0
      </div>
    </aside>
  );
}
