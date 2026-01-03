import React from 'react';
import Layout from '../components/Layout';
import { useTheme } from '../context/ThemeContext';

const Settings: React.FC = () => {
    const { theme, setTheme } = useTheme();

    return (
        <Layout>
            <div className="dashboard-grid">
                <div className="glass-panel full-width" style={{ padding: '40px' }}>
                    <h2 style={{ marginBottom: '24px', color: 'var(--color-text-main)' }}>Settings</h2>

                    <div style={{ marginBottom: '32px' }}>
                        <h3 style={{ color: 'var(--color-text-muted)', marginBottom: '16px' }}>General</h3>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
                            <label style={{ color: 'var(--color-text-main)' }}>Theme Mode:</label>
                            <select
                                value={theme}
                                onChange={(e) => setTheme(e.target.value as 'light' | 'dark')}
                                style={{ padding: '8px', borderRadius: '4px', background: 'rgba(0,0,0,0.3)', color: 'var(--color-text-main)', border: '1px solid var(--glass-border)' }}
                            >
                                <option value="dark">Dark Glass</option>
                                <option value="light">Light Glass</option>
                            </select>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                            <label style={{ color: 'var(--color-text-main)' }}>Refresh Rate:</label>
                            <select style={{ padding: '8px', borderRadius: '4px', background: 'rgba(0,0,0,0.3)', color: 'white', border: '1px solid var(--glass-border)' }}>
                                <option>1.5s (Real-time)</option>
                                <option>5s</option>
                                <option>30s</option>
                            </select>
                        </div>
                    </div>

                    <div>
                        <h3 style={{ color: 'var(--color-text-muted)', marginBottom: '16px' }}>Notifications</h3>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
                            <input type="checkbox" defaultChecked />
                            <span style={{ color: 'var(--color-text-main)' }}>Enable Toast Alerts</span>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                            <input type="checkbox" defaultChecked />
                            <span style={{ color: 'var(--color-text-main)' }}>Sound Effects</span>
                        </div>
                    </div>
                </div>
            </div>
        </Layout>
    );
};

export default Settings;
