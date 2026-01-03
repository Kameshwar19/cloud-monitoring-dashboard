import React from 'react';

interface ActivityPulseProps {
    isAbnormal: boolean;
}

const ActivityPulse: React.FC<ActivityPulseProps> = ({ isAbnormal }) => {
    const color = isAbnormal ? 'var(--color-danger)' : 'var(--color-success)';
    const statusText = isAbnormal ? 'Abnormal Activity Detected' : 'System Healthy';

    return (
        <div className="glass-panel" style={{
            padding: '24px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexDirection: 'column',
            gap: '16px',
            textAlign: 'center'
        }}>
            <div style={{ position: 'relative', width: '60px', height: '60px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                {/* Pulse Rings */}
                <div style={{
                    position: 'absolute',
                    width: '100%',
                    height: '100%',
                    borderRadius: '50%',
                    background: color,
                    opacity: 0.2,
                    animation: 'pulse 2s infinite'
                }}></div>
                <div style={{
                    position: 'absolute',
                    width: '70%',
                    height: '70%',
                    borderRadius: '50%',
                    background: color,
                    opacity: 0.4,
                    animation: 'pulse 2s infinite 0.5s'
                }}></div>
                {/* Core */}
                <div style={{
                    width: '40%',
                    height: '40%',
                    borderRadius: '50%',
                    background: color,
                    boxShadow: `0 0 15px ${color}`
                }}></div>
            </div>

            <style>
                {`
            @keyframes pulse {
                0% { transform: scale(1); opacity: 0.5; }
                100% { transform: scale(1.8); opacity: 0; }
            }
            `}
            </style>

            <div>
                <h4 style={{ margin: '0 0 4px', fontSize: '1rem' }}>Activity Status</h4>
                <span style={{ color: color, fontWeight: 600 }}>{statusText}</span>
            </div>
        </div>
    );
};

export default ActivityPulse;
