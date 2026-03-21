import { useEffect, useState } from 'react';
import type { SystemMetrics } from '../types/metrics';
import { initialMetrics, generateMetric } from '../utils/mockData';

export const generateMetrics = (prev: SystemMetrics): SystemMetrics => {
    return {
        timestamp: new Date().toLocaleTimeString('en-US', { hour12: false }),
        cpuUsage: generateMetric(prev.cpuUsage, 10, 95, 8),
        memoryUsage: generateMetric(prev.memoryUsage, 30, 90, 4),
        networkLatency: generateMetric(prev.networkLatency, 20, 400, 25),
        networkSpeed: generateMetric(prev.networkSpeed, 100, 1000, 50),
        packetLoss: Math.random() > 0.9 ? Math.random() * 2 : 0,
        throughputIn: generateMetric(prev.throughputIn, 0.1, 1.2, 0.1),
        throughputOut: generateMetric(prev.throughputOut, 0.05, 0.8, 0.05),
        activeInstances: 12
    };
};

export const useSocket = () => {
    // We kept the useSocket name to prevent refactoring other components,
    // but this now runs a local simulation instead of connecting to a Socket.io server.
    const [metrics, setMetrics] = useState<SystemMetrics>(initialMetrics);
    const [isConnected, setIsConnected] = useState(false);

    useEffect(() => {
        setIsConnected(true);
        console.log('Connected to local simulator');

        const interval = setInterval(() => {
            setMetrics(prev => generateMetrics(prev));
        }, 1500);

        return () => {
            clearInterval(interval);
            setIsConnected(false);
            console.log('Disconnected from local simulator');
        };
    }, []);

    return { metrics, isConnected };
};
