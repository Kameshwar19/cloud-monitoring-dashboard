import React from 'react';
import { Server, MoreVertical, CheckCircle, AlertTriangle, XCircle } from 'lucide-react';

interface Instance {
    id: string;
    name: string;
    region: string;
    status: 'healthy' | 'warning' | 'down';
    load: number;
    uptime: string;
}

// Mock data for instances - normally this would come from props/store
const instances: Instance[] = [
    { id: '1', name: 'aws-east-1a-prod', region: 'us-east-1', status: 'healthy', load: 45, uptime: '14d 2h' },
    { id: '2', name: 'aws-east-1b-prod', region: 'us-east-1', status: 'healthy', load: 52, uptime: '14d 2h' },
    { id: '3', name: 'aws-west-2a-worker', region: 'us-west-2', status: 'warning', load: 88, uptime: '2d 5h' },
    { id: '4', name: 'gcp-eu-db-primary', region: 'eu-central-1', status: 'healthy', load: 32, uptime: '45d 12h' },
    { id: '5', name: 'azure-asia-cache', region: 'ap-south-1', status: 'down', load: 0, uptime: '0m' },
];

const InstanceList: React.FC = () => {
    const getStatusIcon = (status: Instance['status']) => {
        switch (status) {
            case 'healthy': return <CheckCircle size={16} color="var(--color-success)" />;
            case 'warning': return <AlertTriangle size={16} color="var(--color-warning)" />;
            case 'down': return <XCircle size={16} color="var(--color-danger)" />;
        }
    };

    const getStatusColor = (status: Instance['status']) => {
        switch (status) {
            case 'healthy': return 'var(--color-success)';
            case 'warning': return 'var(--color-warning)';
            case 'down': return 'var(--color-danger)';
        }
    };

    return (
        <div className="glass-panel" style={{ padding: '24px', height: '100%', display: 'flex', flexDirection: 'column' }}>
            <div style={{ marginBottom: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h3 style={{ margin: 0, fontSize: '1.1rem' }}>Active Instances</h3>
                <button style={{ background: 'transparent', border: 'none', color: 'var(--color-text-muted)', cursor: 'pointer' }}>
                    <MoreVertical size={20} />
                </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {instances.map(instance => (
                    <div key={instance.id} style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        padding: '12px',
                        borderRadius: '12px',
                        background: 'rgba(255,255,255,0.02)',
                        border: '1px solid rgba(255,255,255,0.05)'
                    }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                            <div style={{
                                width: '36px', height: '36px',
                                borderRadius: '8px',
                                background: 'rgba(255,255,255,0.05)',
                                display: 'flex', alignItems: 'center', justifyContent: 'center'
                            }}>
                                <Server size={18} color="var(--color-text-muted)" />
                            </div>
                            <div>
                                <div style={{ fontWeight: 500, fontSize: '0.9rem' }}>{instance.name}</div>
                                <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>{instance.region}</div>
                            </div>
                        </div>

                        <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
                            <div style={{ textAlign: 'right', display: 'none', md: 'block' }}>
                                <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>Load</div>
                                <div style={{ fontSize: '0.875rem', fontWeight: 500 }}>{instance.load}%</div>
                            </div>

                            <div style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '6px',
                                padding: '4px 8px',
                                borderRadius: '6px',
                                background: `${getStatusColor(instance.status)}11`,
                                border: `1px solid ${getStatusColor(instance.status)}33`,
                                fontSize: '0.75rem',
                                color: getStatusColor(instance.status)
                            }}>
                                {getStatusIcon(instance.status)}
                                <span style={{ textTransform: 'capitalize' }}>{instance.status}</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default InstanceList;
