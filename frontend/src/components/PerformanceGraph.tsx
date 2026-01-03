import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import type { SystemMetrics } from '../types/metrics';

interface PerformanceGraphProps {
    data: SystemMetrics[];
}

const PerformanceGraph: React.FC<PerformanceGraphProps> = ({ data }) => {
    return (
        <div className="glass-panel" style={{ padding: '24px', height: '400px', display: 'flex', flexDirection: 'column' }}>
            <h3 style={{ margin: '0 0 24px', fontSize: '1.1rem' }}>Resource Performance</h3>

            <div style={{ flex: 1, width: '100%', minHeight: 0 }}>
                <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={data}>
                        <CartesianGrid strokeDasharray="3 3" opacity={0.1} vertical={false} />
                        <XAxis
                            dataKey="timestamp"
                            tick={{ fontSize: 12, fill: 'var(--color-text-muted)' }}
                            axisLine={false}
                            tickLine={false}
                        />
                        <YAxis
                            tick={{ fontSize: 12, fill: 'var(--color-text-muted)' }}
                            axisLine={false}
                            tickLine={false}
                            unit="%"
                            domain={[0, 100]}
                        />
                        <Tooltip
                            contentStyle={{
                                backgroundColor: 'var(--bg-card)',
                                border: 'var(--glass-border)',
                                borderRadius: '8px',
                                color: 'var(--color-text-main)'
                            }}
                        />
                        <Legend wrapperStyle={{ position: 'relative', marginTop: '10px' }} />
                        <Line
                            type="monotone"
                            dataKey="cpuUsage"
                            name="CPU Usage"
                            stroke="var(--color-primary)"
                            strokeWidth={2}
                            dot={false}
                            animationDuration={300}
                        />
                        <Line
                            type="monotone"
                            dataKey="memoryUsage"
                            name="Memory Usage"
                            stroke="var(--color-warning)"
                            strokeWidth={2}
                            dot={false}
                            animationDuration={300}
                        />
                    </LineChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
};

export default PerformanceGraph;
