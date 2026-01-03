import React from 'react';
import { AlertCircle, AlertTriangle, Info } from 'lucide-react';
import type { Anomaly } from '../types/metrics';

interface AnomalyListProps {
    anomalies: Anomaly[];
}

const AnomalyList: React.FC<AnomalyListProps> = ({ anomalies }) => {
    return (
        <div className="glass-panel" style={{ padding: '24px', height: '100%', minHeight: '400px', display: 'flex', flexDirection: 'column' }}>
            <div style={{ marginBottom: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h3 style={{ margin: 0, fontSize: '1.1rem' }}>Detected Anomalies</h3>
                <span style={{
                    fontSize: '0.75rem',
                    padding: '4px 8px',
                    background: 'rgba(255,255,255,0.1)',
                    borderRadius: '12px'
                }}>{anomalies.length} Active</span>
            </div>

            <div style={{ overflowY: 'auto', flex: 1, paddingRight: '8px' }}>
                {anomalies.length === 0 ? (
                    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: 'var(--color-text-muted)', opacity: 0.5 }}>
                        <Info size={48} style={{ marginBottom: '16px' }} />
                        <p>No anomalies detected</p>
                    </div>
                ) : (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                        {anomalies.map((anomaly) => (
                            <div key={anomaly.id} style={{
                                padding: '12px',
                                borderRadius: '12px',
                                background: 'rgba(255,255,255,0.03)',
                                borderLeft: `4px solid ${anomaly.severity === 'critical' ? 'var(--color-danger)' :
                                    anomaly.severity === 'medium' ? 'var(--color-warning)' : 'var(--color-primary)'
                                    }`,
                                display: 'flex',
                                alignItems: 'start',
                                gap: '12px'
                            }}>
                                {anomaly.severity === 'critical' ? <AlertCircle size={20} color="var(--color-danger)" /> :
                                    anomaly.severity === 'medium' ? <AlertTriangle size={20} color="var(--color-warning)" /> :
                                        <Info size={20} color="var(--color-primary)" />}

                                <div style={{ flex: 1 }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                                        <span style={{ fontWeight: 500, fontSize: '0.9rem' }}>{anomaly.type}</span>
                                        <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>{anomaly.timestamp}</span>
                                    </div>
                                    <p style={{ margin: 0, fontSize: '0.875rem', color: 'var(--color-text-muted)' }}>{anomaly.message}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default AnomalyList;
