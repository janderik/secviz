export type Severity = 'info' | 'low' | 'medium' | 'high' | 'critical';

export type AlertStatus = 'new' | 'in_progress' | 'resolved' | 'dismissed';

export type ThreatStatus = 'active' | 'monitoring' | 'mitigated';

export type ActivityType = 'alert' | 'event' | 'threat';

export interface SecurityEvent {
  id: string;
  timestamp: string;
  source: string;
  source_ip: string;
  event_type: string;
  severity: Severity;
  message: string;
  host: string;
  data: Record<string, unknown>;
}

export interface Alert {
  id: string;
  rule_name: string;
  severity: Severity;
  title: string;
  description: string;
  status: AlertStatus;
  timestamp: string;
  host: string;
  source_events: SecurityEvent[];
}

export interface Threat {
  id: string;
  name: string;
  type: string;
  score: number;
  source: string;
  first_seen: string;
  last_seen: string;
  iocs: number;
  status: ThreatStatus;
}

export interface DashboardStats {
  total_events: number;
  active_alerts: number;
  active_threats: number;
  monitored_hosts: number;
  events_timeline: { date: string; count: number }[];
  alerts_by_severity: { severity: string; count: number }[];
  threat_types: { type: string; count: number }[];
  recent_alerts: Alert[];
  activity: { time: string; message: string; type: ActivityType }[];
}

export interface EventFilters {
  source: string;
  event_type: string;
  severity: Severity | '';
  search: string;
}

export interface AlertFilters {
  severity: Severity | '';
  status: AlertStatus | '';
  search: string;
}

export interface ThemeContextType {
  dark: boolean;
  toggle: () => void;
}
