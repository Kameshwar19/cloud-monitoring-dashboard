import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import type { SystemMetrics } from '../types/metrics';

interface NetworkGraphProps {
    data: SystemMetrics[];
}

const NetworkGraph: React.FC<NetworkGraphProps> = ({ data }) => {
    return (
        <div className="glass-panel" style={{ padding: '24px', height: '100%', minHeight: '400px', display: 'flex', flexDirection: 'column' }}>
            <div style={{ marginBottom: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h3 style={{ margin: 0, fontSize: '1.1rem' }}>Network Traffic</h3>
                <div style={{ display: 'flex', gap: '16px', fontSize: '0.875rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', color: 'var(--color-text-muted)' }}>
                        <div style={{ width: '8px', height: '8px', background: '#8884d8', borderRadius: '50%', marginRight: '8px' }}></div>
                        Inbound
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', color: 'var(--color-text-muted)' }}>
                        <div style={{ width: '8px', height: '8px', background: '#82ca9d', borderRadius: '50%', marginRight: '8px' }}></div>
                        Outbound
                    </div>
                </div>
            </div>

            <div style={{ flex: 1, width: '100%', minHeight: 0 }}>
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={data}>
                        <defs>
                            <linearGradient id="colorIn" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#8884d8" stopOpacity={0.3} />
                                <stop offset="95%" stopColor="#8884d8" stopOpacity={0} />
                            </linearGradient>
                            <linearGradient id="colorOut" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#82ca9d" stopOpacity={0.3} />
                                <stop offset="95%" stopColor="#82ca9d" stopOpacity={0} />
                            </linearGradient>
                        </defs>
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
                            unit=" GB/s"
                        />
                        <Tooltip
                            contentStyle={{
                                backgroundColor: 'var(--bg-card)',
                                border: 'var(--glass-border)',
                                borderRadius: '8px',
                                color: 'var(--color-text-main)'
                            }}
                        />
                        <Area type="monotone" dataKey="throughputIn" stroke="#8884d8" strokeWidth={2} fillOpacity={1} fill="url(#colorIn)" animationDuration={300} />
                        <Area type="monotone" dataKey="throughputOut" stroke="#82ca9d" strokeWidth={2} fillOpacity={1} fill="url(#colorOut)" animationDuration={300} />
                    </AreaChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
};

export default NetworkGraph;
