import React, { useState, useEffect } from 'react';
import { Wifi, Activity, Zap, AlertOctagon } from 'lucide-react';
import Layout from '../components/Layout';
import StatCard from '../components/StatCard';
import NetworkGraph from '../components/NetworkGraph';
import AnomalyList from '../components/AnomalyList';
import ActivityPulse from '../components/ActivityPulse';
import type { SystemMetrics, Anomaly } from '../types/metrics';
import { useSocket } from '../hooks/useSocket';
import { useToast } from '../context/ToastContext';
import { detectAnomalies, initialMetrics } from '../utils/mockData';

const HISTORY_SIZE = 30;

const Dashboard: React.FC = () => {
    // Use Real-time Socket Data
    const { metrics, isConnected } = useSocket();
    const { addToast } = useToast(); // Hook for alerts
    const [history, setHistory] = useState<SystemMetrics[]>([initialMetrics]);
    const [anomalies, setAnomalies] = useState<Anomaly[]>([]);

    // History & Anomaly Detection Effect
    useEffect(() => {
        if (!metrics) return; // Don't process if metrics are not yet available from socket

        setHistory(prevHistory => {
            const newHistory = [...prevHistory, metrics];
            if (newHistory.length > HISTORY_SIZE) newHistory.shift();
            return newHistory;
        });

        const detected = detectAnomalies(metrics);
        if (detected.length > 0) {
            setAnomalies(prevAnomalies => {
                // Alert for new critical anomalies
                detected.forEach(d => {
                    const exists = prevAnomalies.some(p => p.type === d.type && p.timestamp === d.timestamp);
                    if (!exists && d.severity === 'critical') {
                        addToast(d.message, 'error');
                    } else if (!exists && d.severity === 'medium') {
                        // Optional: Warning toasts? Let's skip to avoid noise, or maybe just log.
                        // addToast(d.message, 'warning'); 
                    }
                });

                const updated = [...detected, ...prevAnomalies].slice(0, 50);
                return updated;
            });
        }
    }, [metrics, addToast]);

    // Determine global status based on recent anomalies
    const activeAbnormal = anomalies.some(a => a.value === metrics?.cpuUsage || a.value === metrics?.networkLatency || a.value === metrics?.packetLoss);

    // Fallback if metrics is undefined initially
    const currentMetrics = metrics || initialMetrics;

    return (
        <Layout>
            <div className="dashboard-grid">
                {/* Top Row: Key Metrics */}
                <StatCard
                    title="Network Latency"
                    value={currentMetrics.networkLatency.toFixed(0)}
                    unit="ms"
                    icon={Activity}
                    status={currentMetrics.networkLatency > 150 ? 'warning' : 'normal'}
                />
                <StatCard
                    title="Network Speed"
                    value={currentMetrics.networkSpeed.toFixed(0)}
                    unit="Mbps"
                    icon={Wifi}
                />
                <StatCard
                    title="Packet Data Loss"
                    value={currentMetrics.packetLoss.toFixed(2)}
                    unit="%"
                    icon={AlertOctagon}
                    status={currentMetrics.packetLoss > 0.5 ? 'critical' : 'normal'}
                />
                <StatCard
                    title="Total Throughput"
                    value={(currentMetrics.throughputIn + currentMetrics.throughputOut).toFixed(1)}
                    unit="GB/s"
                    icon={Zap}
                />

                {/* Middle Row: Network Graph & Pulse */}
                <div style={{ gridColumn: 'span 2', height: 'calc(100vh - 380px)', minHeight: '500px' }}>
                    <NetworkGraph data={history} />
                </div>
                <div style={{ gridColumn: 'span 1', display: 'flex', flexDirection: 'column', gap: 'var(--spacing-lg)', height: '100%' }}>
                    <ActivityPulse isAbnormal={activeAbnormal} />
                    <div style={{ flex: 1, minHeight: 0 }}>
                        <AnomalyList anomalies={anomalies} />
                    </div>
                </div>

                {/* Bottom Row Removed */}
            </div>
        </Layout>
    );
};

export default Dashboard;
