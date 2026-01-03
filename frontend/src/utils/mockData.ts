import type { SystemMetrics, Anomaly } from '../types/metrics';

export const generateMetric = (prev: number, min: number, max: number, volatility: number = 5): number => {
    const change = (Math.random() - 0.5) * volatility;
    let next = prev + change;
    return Math.max(min, Math.min(max, next));
};

export const detectAnomalies = (metrics: SystemMetrics): Anomaly[] => {
    const anomalies: Anomaly[] = [];
    const now = new Date().toLocaleTimeString();

    if (metrics.cpuUsage > 90) {
        anomalies.push({
            id: Math.random().toString(36).substr(2, 9),
            timestamp: now,
            type: 'CPU',
            severity: 'critical',
            message: 'CPU Load Critical (>90%)',
            value: metrics.cpuUsage,
            threshold: 90
        });
    }

    if (metrics.networkLatency > 150) {
        anomalies.push({
            id: Math.random().toString(36).substr(2, 9),
            timestamp: now,
            type: 'LATENCY',
            severity: metrics.networkLatency > 300 ? 'critical' : 'medium',
            message: `High Latency (${metrics.networkLatency.toFixed(0)}ms)`,
            value: metrics.networkLatency,
            threshold: 150
        });
    }

    if (metrics.packetLoss > 1) {
        anomalies.push({
            id: Math.random().toString(36).substr(2, 9),
            timestamp: now,
            type: 'PACKET_LOSS',
            severity: 'critical',
            message: `Packet Loss Detected (${metrics.packetLoss.toFixed(2)}%)`,
            value: metrics.packetLoss,
            threshold: 1
        });
    }

    return anomalies;
};

export const initialMetrics: SystemMetrics = {
    timestamp: new Date().toLocaleTimeString(),
    cpuUsage: 45,
    memoryUsage: 60,
    networkLatency: 45,
    networkSpeed: 850,
    packetLoss: 0,
    throughputIn: 0.5,
    throughputOut: 0.2,
    activeInstances: 12
};
