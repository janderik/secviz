export function formatDate(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export function formatDateTime(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  });
}

export function formatTime(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  });
}

export function formatNumber(n: number): string {
  if (n >= 1_000_000) return (n / 1_000_000).toFixed(1) + 'M';
  if (n >= 1_000) return (n / 1_000).toFixed(1) + 'K';
  return n.toLocaleString();
}

export function timeAgo(iso: string): string {
  const now = Date.now();
  const then = new Date(iso).getTime();
  const diff = now - then;
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return 'just now';
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  const days = Math.floor(hrs / 24);
  if (days < 30) return `${days}d ago`;
  return formatDate(iso);
}

export function truncate(str: string, len: number): string {
  if (str.length <= len) return str;
  return str.slice(0, len) + '...';
}

export function formatIpGeo(ip: string): { country: string; code: string; lat: number; lng: number } {
  const map: Record<string, { country: string; code: string; lat: number; lng: number }> = {
    '10.0.0.': { country: 'United States', code: 'US', lat: 37.09, lng: -95.71 },
    '192.168.': { country: 'Germany', code: 'DE', lat: 51.16, lng: 10.45 },
    '172.16.': { country: 'Russia', code: 'RU', lat: 61.52, lng: 105.32 },
    '203.0.': { country: 'China', code: 'CN', lat: 35.86, lng: 104.19 },
    '45.33.': { country: 'United Kingdom', code: 'GB', lat: 55.38, lng: -3.44 },
    '89.': { country: 'France', code: 'FR', lat: 46.60, lng: 1.88 },
    '31.': { country: 'Netherlands', code: 'NL', lat: 52.13, lng: 5.29 },
    '185.': { country: 'Ukraine', code: 'UA', lat: 48.38, lng: 31.17 },
    '103.': { country: 'India', code: 'IN', lat: 20.59, lng: 78.96 },
    '177.': { country: 'Brazil', code: 'BR', lat: -14.23, lng: -51.93 },
    '1.': { country: 'Japan', code: 'JP', lat: 36.20, lng: 138.25 },
    '27.': { country: 'South Korea', code: 'KR', lat: 35.91, lng: 127.77 },
    '5.': { country: 'Nigeria', code: 'NG', lat: 9.08, lng: 8.68 },
    '41.': { country: 'South Africa', code: 'ZA', lat: -30.56, lng: 22.94 },
    '116.': { country: 'Singapore', code: 'SG', lat: 1.35, lng: 103.82 },
  };
  for (const [prefix, info] of Object.entries(map)) {
    if (ip.startsWith(prefix)) return info;
  }
  return { country: 'Unknown', code: '??', lat: 0, lng: 0 };
}
