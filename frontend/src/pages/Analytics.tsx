import React from 'react';
import Layout from '../components/Layout';
import PerformanceGraph from '../components/PerformanceGraph';
import NetworkGraph from '../components/NetworkGraph';
import { useSocket } from '../hooks/useSocket';
import { initialMetrics } from '../utils/mockData';
import type { SystemMetrics } from '../types/metrics';

const Analytics: React.FC = () => {
    const { metrics } = useSocket();
    const [history, setHistory] = React.useState<SystemMetrics[]>([initialMetrics]);

    React.useEffect(() => {
        if (!metrics) return;
        setHistory(prev => {
            const newHistory = [...prev, metrics];
            if (newHistory.length > 50) newHistory.shift();
            return newHistory;
        });
    }, [metrics]);

    return (
        <Layout>
            <div className="dashboard-grid">
                <div className="full-width">
                    <h2 style={{ marginBottom: '20px', color: 'var(--color-text-main)' }}>Deep Analytics</h2>
                </div>

                <div style={{ gridColumn: 'span 2' }}>
                    <h3 style={{ marginBottom: '10px', color: 'var(--color-text-muted)' }}>Network Traffic Trend</h3>
                    <NetworkGraph data={history} />
                </div>

                <div style={{ gridColumn: 'span 2' }}>
                    <h3 style={{ marginBottom: '10px', color: 'var(--color-text-muted)' }}>System Performance History</h3>
                    <PerformanceGraph data={history} />
                </div>
            </div>
        </Layout>
    );
};

export default Analytics;
