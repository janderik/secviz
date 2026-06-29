import { Outlet } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { Header } from './Header';

export function Layout() {
  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      <Sidebar />
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
        <Header />
        <main style={{
          flex: 1,
          padding: 24,
          overflowY: 'auto',
          backgroundColor: '#0a0a0f',
        }}>
          <Outlet />
        </main>
      </div>
    </div>
  );
}
