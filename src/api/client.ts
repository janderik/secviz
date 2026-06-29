import type { Alert, DashboardStats, SecurityEvent, Threat, Severity } from '../types';
import { SENTINEL_EYE_API, THREAT_PULSE_API } from '../utils/constants';

function pick<T>(arr: T[]): T { return arr[Math.floor(Math.random() * arr.length)]; }
function rand(min: number, max: number): number { return Math.floor(Math.random() * (max - min + 1)) + min; }
function randDate(daysAgo: number): string {
  const d = new Date();
  d.setDate(d.getDate() - rand(0, daysAgo));
  d.setHours(rand(0, 23));
  d.setMinutes(rand(0, 59));
  d.setSeconds(rand(0, 59));
  return d.toISOString();
}

const SOURCE_IPS = ['10.0.0.45', '10.0.0.12', '192.168.1.100', '192.168.1.50', '172.16.0.88', '203.0.113.42', '45.33.32.156', '89.145.67.23', '31.220.15.8', '185.130.5.77', '103.235.46.12', '177.54.32.90', '1.22.33.111', '27.96.44.12', '5.34.56.78', '41.203.67.89', '116.12.34.56'];
const HOSTS = ['web-01', 'web-02', 'db-01', 'db-02', 'api-01', 'app-01', 'app-02', 'cache-01', 'worker-01', 'worker-02', 'mail-01', 'dns-01', 'monitor-01', 'bastion-01', 'vpn-01'];
const SOURCES = ['SentinelEye', 'ThreatPulse', 'CloudWatch', 'Sysmon', 'Wazuh', 'Suricata', 'Zeek', 'Osquery'];
const EVENT_TYPES = ['authentication', 'network_scan', 'port_scan', 'dns_query', 'http_request', 'file_access', 'process_creation', 'registry_change', 'privilege_escalation', 'failed_login', 'successful_login', 'vpn_connect', 'vpn_disconnect', 'email_received', 'email_sent', 'firewall_block', 'ids_alert', 'malware_detected', 'policy_violation', 'data_transfer'];
const SEVERITIES: Severity[] = ['info', 'low', 'medium', 'high', 'critical'];
const THREAT_TYPES = ['Malware', 'Phishing', 'Ransomware', 'DDoS', 'Insider Threat', 'APT', 'Web Attack', 'Botnet', 'Data Exfiltration', 'Reconnaissance'];
const RULE_NAMES = ['Suspicious Login', 'Port Scan Detected', 'Malware Signature Match', 'Data Exfiltration', 'Brute Force Attack', 'DNS Tunneling', 'Privilege Escalation', 'C2 Beacon Detected', 'Ransomware Behavior', 'Phishing Campaign', 'DDoS Pattern', 'Unusual VPN Access', 'Policy Violation', 'Zero-Day Exploit', 'Credential Dumping'];
const EVENT_MESSAGES: Record<string, string[]> = {
  authentication: ['User {user} authenticated from {ip}', 'Kerberos ticket request from {ip}', 'NTLM authentication attempt'],
  network_scan: ['Network scan detected from {ip}', 'Host discovery scan from {ip}', 'Service enumeration from {ip}'],
  port_scan: ['Port scan from {ip} - {count} ports in {sec}s', 'SYN scan detected from {ip}', 'TCP connect scan from {ip}'],
  dns_query: ['DNS query for {domain} from {host}', 'Suspicious DNS resolution for {domain}', 'DNS TTL anomaly detected'],
  http_request: ['{method} {path} from {ip} - {status}', 'Suspicious HTTP request to {path}', 'API call to {path} from {ip}'],
  file_access: ['File {file} accessed by {user}', 'Sensitive file read: {file}', 'File permission change on {file}'],
  process_creation: ['Process {proc} started by user {user}', 'New service installed: {service}', 'Scheduled task created: {task}'],
  failed_login: ['Failed login for user {user} from {ip} ({count} attempts)', 'SSH authentication failure from {ip}', 'RDP login failure from {ip}'],
  successful_login: ['Successful login for user {user} from {ip}', 'SSH session opened from {ip}', 'Console login user {user}'],
  firewall_block: ['Firewall blocked connection from {ip} to port {port}', 'IPS blocked traffic from {ip}', 'WAF blocked SQL injection from {ip}'],
  ids_alert: ['IDS signature {sig} triggered by {ip}', 'Anomaly alert: traffic spike from {ip}', 'Protocol violation from {ip}'],
  malware_detected: ['Malware {malware} detected on {host}', 'Antivirus alert: {threat} on {host}', 'Behavioral detection: {behavior}'],
};
const USERS = ['admin', 'root', 'svc_account', 'deploy', 'backup', 'monitor', 'jdoe', 'asmith', 'lwang', 'kbrown', 'mwilson', 'djohnson', 'rtaylor', 'agarcia', 'pmoore'];

function generateEvent(): SecurityEvent {
  const etype = pick(EVENT_TYPES);
  const ip = pick(SOURCE_IPS);
  const host = pick(HOSTS);
  const msgs = EVENT_MESSAGES[etype] || ['Event detected from {ip}'];
  let msg = pick(msgs);
  msg = msg.replace('{ip}', ip)
    .replace('{host}', host)
    .replace('{user}', pick(USERS))
    .replace('{domain}', pick(['evil.com', 'malware.xyz', 'phish.me', 'bad.host', 'legit-site.com']))
    .replace('{file}', pick(['/etc/passwd', '/etc/shadow', '/var/log/auth.log', '/home/admin/.ssh/authorized_keys', 'C:\\Windows\\System32\\config\\SAM']))
    .replace('{proc}', pick(['powershell.exe', 'cmd.exe', 'wscript.exe', 'bash', 'python3', 'nc.exe']))
    .replace('{service}', pick(['EvilService', 'BackdoorSvc', 'RemoteManager']))
    .replace('{task}', pick(['UpdaterTask', 'SystemCheck', 'RemoteAccess']))
    .replace('{count}', String(rand(5, 500)))
    .replace('{sec}', String(rand(1, 30)))
    .replace('{ports}', String(rand(100, 10000)))
    .replace('{method}', pick(['GET', 'POST', 'PUT', 'DELETE']))
    .replace('{path}', pick(['/admin', '/wp-admin', '/api/v1/login', '/.env', '/../../../etc/passwd']))
    .replace('{status}', String(pick([200, 201, 301, 401, 403, 404, 500])))
    .replace('{port}', String(rand(1, 65535)))
    .replace('{sig}', pick(['ET_MALWARE', 'SHELLCODE_x86', 'SQL_INJECTION', 'XSS_ATTEMPT']))
    .replace('{malware}', pick(['Trojan.Generic', 'Ransomware.A', 'Backdoor.B', 'Worm.C']))
    .replace('{threat}', pick(['Ransomware', 'Trojan', 'Worm', 'Spyware']))
    .replace('{behavior}', pick(['Process injection', 'Persistence mechanism', 'Credential theft']));
  return {
    id: `evt-${Date.now()}-${rand(1000, 9999)}-${Math.random().toString(36).slice(2, 6)}`,
    timestamp: randDate(30),
    source: pick(SOURCES),
    source_ip: ip,
    event_type: etype,
    severity: Math.random() < 0.6 ? pick(['info', 'low']) : pick(SEVERITIES),
    message: msg,
    host,
    data: {},
  };
}

function generateAlert(events: SecurityEvent[]): Alert {
  const sev = pick(['medium', 'high', 'critical'] as const);
  return {
    id: `alert-${Date.now()}-${rand(1000, 9999)}`,
    rule_name: pick(RULE_NAMES),
    severity: sev,
    title: `${pick(RULE_NAMES)} detected on ${pick(HOSTS)}`,
    description: `Alert triggered by ${pick(SOURCES)} indicating potential security incident. Severity level: ${sev}. Immediate investigation recommended.`,
    status: pick(['new', 'in_progress', 'resolved', 'dismissed']),
    timestamp: randDate(14),
    host: pick(HOSTS),
    source_events: events.slice(0, rand(1, 3)),
  };
}

function generateThreat(): Threat {
  const ttype = pick(THREAT_TYPES);
  return {
    id: `threat-${rand(100, 999)}`,
    name: `${ttype} Campaign ${String.fromCharCode(65 + rand(0, 25))}-${rand(100, 999)}`,
    type: ttype,
    score: rand(20, 100),
    source: pick(['SentinelEye', 'ThreatPulse', 'OSINT', 'VirusTotal', 'AlienVault']),
    first_seen: randDate(60),
    last_seen: randDate(1),
    iocs: rand(1, 50),
    status: pick(['active', 'monitoring', 'mitigated']),
  };
}

function generateActivity(): { time: string; message: string; type: 'alert' | 'event' | 'threat' } {
  const type = pick(['alert', 'event', 'threat'] as const);
  const messages = {
    alert: ['Critical alert triggered: {rule}', 'New {sev} severity alert', 'Alert resolved: {rule}'],
    event: ['{count} events from {host}', 'Spike in {type} events detected', 'Event storm from {ip}'],
    threat: ['New threat identified: {name}', 'Threat score updated: {name} ({score})', 'IOC added to {name}'],
  };
  let msg = pick(messages[type]);
  msg = msg.replace('{rule}', pick(RULE_NAMES))
    .replace('{sev}', pick(['high', 'critical']))
    .replace('{count}', String(rand(10, 1000)))
    .replace('{host}', pick(HOSTS))
    .replace('{type}', pick(EVENT_TYPES))
    .replace('{ip}', pick(SOURCE_IPS))
    .replace('{name}', pick(THREAT_TYPES) + ' Campaign ' + String.fromCharCode(65 + rand(0, 25)))
    .replace('{score}', String(rand(30, 100)));
  return { time: randDate(1), message: msg, type };
}

function seedEvents(): SecurityEvent[] {
  const events: SecurityEvent[] = [];
  const now = Date.now();
  const dayMs = 86400000;
  for (let i = 0; i < 1000; i++) {
    const dayOffset = rand(0, 29);
    const hour = Math.random() < 0.7 ? rand(8, 18) : rand(0, 23);
    const d = new Date(now - dayOffset * dayMs);
    d.setHours(hour, rand(0, 59), rand(0, 59), rand(0, 999));
    const e = generateEvent();
    e.timestamp = d.toISOString();
    e.id = `evt-${String(i).padStart(5, '0')}`;
    events.push(e);
  }
  return events.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
}

function seedAlerts(events: SecurityEvent[]): Alert[] {
  const alerts: Alert[] = [];
  for (let i = 0; i < 50; i++) {
    const a = generateAlert(events);
    a.id = `alert-${String(i).padStart(3, '0')}`;
    a.timestamp = randDate(14);
    alerts.push(a);
  }
  return alerts.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
}

function seedThreats(): Threat[] {
  const threats: Threat[] = [];
  for (let i = 0; i < 20; i++) {
    const t = generateThreat();
    t.id = `threat-${String(i).padStart(3, '0')}`;
    threats.push(t);
  }
  return threats;
}

let cachedEvents: SecurityEvent[] | null = null;
let cachedAlerts: Alert[] | null = null;
let cachedThreats: Threat[] | null = null;

function getEvents(): SecurityEvent[] {
  if (!cachedEvents) cachedEvents = seedEvents();
  return cachedEvents;
}

function getAlerts(): Alert[] {
  if (!cachedAlerts) cachedAlerts = seedAlerts(getEvents());
  return cachedAlerts;
}

function getThreats(): Threat[] {
  if (!cachedThreats) cachedThreats = seedThreats();
  return cachedThreats;
}

function buildStats(): DashboardStats {
  const events = getEvents();
  const alerts = getAlerts();
  const threats = getThreats();

  const timelineMap: Record<string, number> = {};
  events.forEach(e => {
    const day = e.timestamp.slice(0, 10);
    timelineMap[day] = (timelineMap[day] || 0) + 1;
  });
  const eventsTimeline = Object.entries(timelineMap)
    .map(([date, count]) => ({ date, count }))
    .sort((a, b) => a.date.localeCompare(b.date));

  const severityCount: Record<string, number> = {};
  alerts.forEach(a => {
    severityCount[a.severity] = (severityCount[a.severity] || 0) + 1;
  });
  const alertsBySeverity = Object.entries(severityCount).map(([severity, count]) => ({ severity, count }));

  const typeCount: Record<string, number> = {};
  threats.forEach(t => {
    typeCount[t.type] = (typeCount[t.type] || 0) + 1;
  });
  const threatTypes = Object.entries(typeCount).map(([type, count]) => ({ type, count }));

  const activity: { time: string; message: string; type: 'alert' | 'event' | 'threat' }[] = [];
  for (let i = 0; i < 20; i++) {
    activity.push(generateActivity());
  }

  return {
    total_events: events.length,
    active_alerts: alerts.filter(a => a.status === 'new' || a.status === 'in_progress').length,
    active_threats: threats.filter(t => t.status === 'active').length,
    monitored_hosts: HOSTS.length,
    events_timeline: eventsTimeline,
    alerts_by_severity: alertsBySeverity,
    threat_types: threatTypes,
    recent_alerts: alerts.slice(0, 8),
    activity: activity.sort((a, b) => new Date(b.time).getTime() - new Date(a.time).getTime()),
  };
}

async function fetchJson<T>(url: string, signal?: AbortSignal): Promise<T> {
  const res = await fetch(url, { signal, headers: { 'Accept': 'application/json' } });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

export async function fetchStats(signal?: AbortSignal): Promise<DashboardStats> {
  try {
    return await fetchJson<DashboardStats>(`${SENTINEL_EYE_API}/api/stats`, signal);
  } catch {
    return buildStats();
  }
}

export async function fetchEvents(signal?: AbortSignal): Promise<SecurityEvent[]> {
  try {
    return await fetchJson<SecurityEvent[]>(`${SENTINEL_EYE_API}/api/events`, signal);
  } catch {
    return getEvents();
  }
}

export async function fetchAlerts(signal?: AbortSignal): Promise<Alert[]> {
  try {
    return await fetchJson<Alert[]>(`${SENTINEL_EYE_API}/api/alerts`, signal);
  } catch {
    return getAlerts();
  }
}

export async function fetchThreats(signal?: AbortSignal): Promise<Threat[]> {
  try {
    return await fetchJson<Threat[]>(`${THREAT_PULSE_API}/api/threats`, signal);
  } catch {
    return getThreats();
  }
}
