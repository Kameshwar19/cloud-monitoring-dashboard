import React from 'react';
import type { LucideIcon } from 'lucide-react';

interface StatCardProps {
    title: string;
    value: string | number;
    unit?: string;
    icon: LucideIcon;
    trend?: {
        value: number;
        isPositive: boolean;
    };
    status?: 'normal' | 'warning' | 'critical';
}

const StatCard: React.FC<StatCardProps> = ({ title, value, unit, icon: Icon, status = 'normal' }) => {
    const getStatusColor = () => {
        switch (status) {
            case 'warning': return 'var(--color-warning)';
            case 'critical': return 'var(--color-danger)';
            case 'normal':
            default: return 'var(--color-primary)';
        }
    };

    return (
        <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div>
                <h3 style={{ margin: 0, fontSize: '0.875rem', color: 'var(--color-text-muted)', fontWeight: 500 }}>{title}</h3>
                <div style={{ marginTop: '0.5rem', fontSize: '2rem', fontWeight: 600, color: 'var(--color-text-main)' }}>
                    {value}
                    {unit && <span style={{ fontSize: '1rem', marginLeft: '0.25rem', color: 'var(--color-text-muted)' }}>{unit}</span>}
                </div>
            </div>
            <div style={{
                width: '48px',
                height: '48px',
                borderRadius: '12px',
                background: `linear-gradient(135deg, ${getStatusColor()}22, ${getStatusColor()}11)`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                border: `1px solid ${getStatusColor()}44`
            }}>
                <Icon size={24} color={getStatusColor()} />
            </div>
        </div>
    );
};

export default StatCard;
