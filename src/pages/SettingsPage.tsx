import { useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import { SENTINEL_EYE_API, THREAT_PULSE_API, WS_URL } from '../utils/constants';

export function SettingsPage() {
  const { dark, toggle } = useTheme();
  const [sentinelApi, setSentinelApi] = useState(SENTINEL_EYE_API);
  const [threatApi, setThreatApi] = useState(THREAT_PULSE_API);
  const [wsUrl, setWsUrl] = useState(WS_URL);
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    localStorage.setItem('VITE_SENTINEL_EYE_API', sentinelApi);
    localStorage.setItem('VITE_THREAT_PULSE_API', threatApi);
    localStorage.setItem('VITE_WS_URL', wsUrl);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div style={{ maxWidth: 600, display: 'flex', flexDirection: 'column', gap: 20 }}>
      <Section title="Appearance">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <div style={{ color: '#ccc', fontSize: 14 }}>Dark Theme</div>
            <div style={{ color: '#666', fontSize: 12 }}>Toggle between dark and light mode</div>
          </div>
          <button
            onClick={toggle}
            style={{
              width: 48,
              height: 26,
              borderRadius: 13,
              border: 'none',
              cursor: 'pointer',
              position: 'relative',
              backgroundColor: dark ? '#00ff41' : '#333',
              transition: 'background 0.2s',
            }}
          >
            <div style={{
              width: 20,
              height: 20,
              borderRadius: '50%',
              backgroundColor: '#0a0a0f',
              position: 'absolute',
              top: 3,
              left: dark ? 25 : 3,
              transition: 'left 0.2s',
            }} />
          </button>
        </div>
      </Section>

      <Section title="API Configuration">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div>
            <label style={{ display: 'block', fontSize: 12, color: '#888', marginBottom: 4 }}>SentinelEye API URL</label>
            <input value={sentinelApi} onChange={e => setSentinelApi(e.target.value)} style={inputStyle} />
          </div>
          <div>
            <label style={{ display: 'block', fontSize: 12, color: '#888', marginBottom: 4 }}>ThreatPulse API URL</label>
            <input value={threatApi} onChange={e => setThreatApi(e.target.value)} style={inputStyle} />
          </div>
          <div>
            <label style={{ display: 'block', fontSize: 12, color: '#888', marginBottom: 4 }}>WebSocket URL</label>
            <input value={wsUrl} onChange={e => setWsUrl(e.target.value)} style={inputStyle} />
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <button onClick={handleSave} style={{
              padding: '10px 28px',
              background: '#00ff41',
              color: '#0a0a0f',
              border: 'none',
              borderRadius: 6,
              fontSize: 14,
              fontWeight: 600,
              cursor: 'pointer',
              fontFamily: 'inherit',
            }}>Save Configuration</button>
            {saved && <span style={{ color: '#00ff41', fontSize: 13 }}>✓ Saved</span>}
          </div>
          <div style={{ fontSize: 12, color: '#555', lineHeight: 1.5 }}>
            Changes are stored locally. The app will use mock data if APIs are unreachable.
          </div>
        </div>
      </Section>

      <Section title="About">
        <div style={{ fontSize: 13, color: '#888', lineHeight: 1.6 }}>
          <p style={{ margin: 0 }}><strong style={{ color: '#aaa' }}>SecViz</strong> — Security Dashboard v1.0.0</p>
          <p style={{ margin: '8px 0 0' }}>Built with React, TypeScript, Vite &amp; Recharts. Connects to SentinelEye and ThreatPulse backends. Mock data generator included for standalone use.</p>
        </div>
      </Section>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div style={{
      backgroundColor: '#13131f',
      borderRadius: 10,
      border: '1px solid rgba(0,255,65,0.1)',
      padding: 24,
    }}>
      <h3 style={{ margin: '0 0 16px', fontSize: 14, fontWeight: 500, color: '#aaa' }}>{title}</h3>
      {children}
    </div>
  );
}

const inputStyle: React.CSSProperties = {
  width: '100%',
  padding: '10px 14px',
  background: '#0a0a0f',
  border: '1px solid rgba(0,255,65,0.2)',
  borderRadius: 6,
  color: '#ccc',
  fontSize: 13,
  fontFamily: 'inherit',
  outline: 'none',
  boxSizing: 'border-box',
};
