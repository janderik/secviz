interface Props {
  title?: string;
  message?: string;
  icon?: string;
}

export function EmptyState({ title = 'No Data', message = 'Nothing to display yet', icon = '🔍' }: Props) {
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: 60,
      gap: 12,
      color: '#555',
    }}>
      <span style={{ fontSize: 40 }}>{icon}</span>
      <span style={{ fontSize: 16, fontWeight: 600, color: '#888' }}>{title}</span>
      <span style={{ fontSize: 13 }}>{message}</span>
    </div>
  );
}
