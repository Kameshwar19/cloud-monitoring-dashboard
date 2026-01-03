export interface SystemMetrics {
  timestamp: string;
  cpuUsage: number;
  memoryUsage: number;
  networkLatency: number; // ms
  networkSpeed: number; // Mbps
  packetLoss: number; // %
  throughputIn: number; // GB/s
  throughputOut: number; // GB/s
  activeInstances: number;
}

export interface Anomaly {
  id: string;
  timestamp: string;
  type: 'CPU' | 'MEMORY' | 'LATENCY' | 'PACKET_LOSS';
  severity: 'low' | 'medium' | 'critical';
  message: string;
  value: number;
  threshold: number;
}

export type AlertType = 'info' | 'warning' | 'error' | 'success';

export interface Alert {
    id: string;
    message: string;
    type: AlertType;
}
