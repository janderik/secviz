export const SEVERITY_COLORS: Record<string, string> = {
  info: '#0affed',
  low: '#00ff41',
  medium: '#ffaa00',
  high: '#ff6600',
  critical: '#ff3355',
};

export const STATUS_COLORS: Record<string, string> = {
  new: '#00ff41',
  in_progress: '#ffaa00',
  resolved: '#0affed',
  dismissed: '#555',
  active: '#ff3355',
  monitoring: '#ffaa00',
  mitigated: '#00ff41',
};

export const THREAT_TYPE_COLORS: Record<string, string> = {
  Malware: '#ff3355',
  Phishing: '#ff6600',
  Ransomware: '#cc0033',
  DDoS: '#ffaa00',
  'Insider Threat': '#0affed',
  APT: '#ff3355',
  'Web Attack': '#00ff41',
  Botnet: '#aa00ff',
  'Data Exfiltration': '#0affed',
  Reconnaissance: '#00ff41',
};

export const SENTINEL_EYE_API = import.meta.env.VITE_SENTINEL_EYE_API || 'http://localhost:5000';
export const THREAT_PULSE_API = import.meta.env.VITE_THREAT_PULSE_API || 'http://localhost:5001';
export const WS_URL = import.meta.env.VITE_WS_URL || 'ws://localhost:5000/ws';
