export interface SystemMetrics {
    timestamp: string;
    cpuUsage: number;
    memoryUsage: number;
    networkLatency: number;
    networkSpeed: number;
    packetLoss: number;
    throughputIn: number;
    throughputOut: number;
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

const generateValue = (prev: number, min: number, max: number, volatility: number = 5): number => {
    const change = (Math.random() - 0.5) * volatility;
    let next = prev + change;
    return Math.max(min, Math.min(max, next));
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

export const generateMetrics = (prev: SystemMetrics): SystemMetrics => {
    // Generate new values based on previous state
    const newMetrics = {
        timestamp: new Date().toLocaleTimeString('en-US', { hour12: false }),
        cpuUsage: generateValue(prev.cpuUsage, 10, 95, 8),
        memoryUsage: generateValue(prev.memoryUsage, 30, 90, 4),
        networkLatency: generateValue(prev.networkLatency, 20, 400, 25),
        networkSpeed: generateValue(prev.networkSpeed, 100, 1000, 50),
        packetLoss: Math.random() > 0.9 ? Math.random() * 2 : 0,
        throughputIn: generateValue(prev.throughputIn, 0.1, 1.2, 0.1),
        throughputOut: generateValue(prev.throughputOut, 0.05, 0.8, 0.05),
        activeInstances: 12
    };

    return newMetrics;
};

// Simple anomaly detection to run on the server if needed,
// though for now we just emit raw metrics and let frontend detect,
// OR we can emit anomalies too. Let's keep it simple and just emit metrics.
