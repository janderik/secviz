import { Component, type ErrorInfo, type ReactNode } from 'react';

interface Props { children: ReactNode; }
interface State { hasError: boolean; error: Error | null; }

export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false, error: null };

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('ErrorBoundary caught:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: 60,
          color: '#ff3355',
          gap: 16,
        }}>
          <span style={{ fontSize: 48 }}>⚠</span>
          <h2 style={{ margin: 0, color: '#ff3355' }}>Something went wrong</h2>
          <p style={{ color: '#888', fontSize: 13, maxWidth: 400, textAlign: 'center' }}>
            {this.state.error?.message || 'An unexpected error occurred'}
          </p>
          <button onClick={() => this.setState({ hasError: false, error: null })}
            style={{
              padding: '8px 24px',
              background: '#00ff41',
              color: '#0a0a0f',
              border: 'none',
              borderRadius: 4,
              cursor: 'pointer',
              fontWeight: 600,
              fontFamily: 'inherit',
            }}>
            Retry
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}
