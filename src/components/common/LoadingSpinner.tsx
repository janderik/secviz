export function LoadingSpinner({ text = 'Loading...' }: { text?: string }) {
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: 60,
      gap: 16,
      color: '#00ff41',
    }}>
      <div style={{
        width: 40,
        height: 40,
        border: '2px solid rgba(0,255,65,0.15)',
        borderTopColor: '#00ff41',
        borderRadius: '50%',
        animation: 'spin 0.8s linear infinite',
      }} />
      <span style={{ fontSize: 14, opacity: 0.7 }}>{text}</span>
    </div>
  );
}
