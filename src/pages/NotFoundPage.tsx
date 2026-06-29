import { Link } from 'react-router-dom';

export function NotFoundPage() {
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: 80,
      gap: 16,
      textAlign: 'center',
    }}>
      <div style={{ fontSize: 80, fontWeight: 700, color: '#00ff41', opacity: 0.3, fontFamily: 'monospace' }}>
        404
      </div>
      <h2 style={{ margin: 0, color: '#ccc', fontSize: 22 }}>Page Not Found</h2>
      <p style={{ color: '#666', fontSize: 14, maxWidth: 400 }}>
        The security event you're looking for doesn't exist or has been redirected.
      </p>
      <Link to="/" style={{
        padding: '10px 28px',
        background: '#00ff41',
        color: '#0a0a0f',
        textDecoration: 'none',
        borderRadius: 6,
        fontWeight: 600,
        fontSize: 14,
        fontFamily: 'inherit',
      }}>
        Return to Dashboard
      </Link>
    </div>
  );
}
