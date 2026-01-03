import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Activity, Server, Settings, Bell } from 'lucide-react';
import '../assets/styles/variables.css';

const SidebarItem = ({ icon: Icon, label, to }: { icon: any, label: string, to: string }) => (
    <NavLink
        to={to}
        style={{ textDecoration: 'none' }}
        className={({ isActive }) => isActive ? 'active-nav-item' : ''}
    >
        {({ isActive }) => (
            <div style={{
                display: 'flex',
                alignItems: 'center',
                padding: '12px 16px',
                marginBottom: '8px',
                borderRadius: '12px',
                cursor: 'pointer',
                background: isActive ? 'linear-gradient(90deg, rgba(56, 189, 248, 0.1), transparent)' : 'transparent',
                borderLeft: isActive ? '3px solid var(--color-primary)' : '3px solid transparent',
                color: isActive ? 'var(--color-primary)' : 'var(--color-text-muted)',
                transition: 'all 0.2s ease'
            }}>
                <Icon size={20} style={{ marginRight: '12px' }} />
                <span style={{ fontWeight: 500 }}>{label}</span>
            </div>
        )}
    </NavLink>
);

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    return (
        <div style={{ display: 'flex', minHeight: '100vh', background: 'var(--bg-app)' }}>
            {/* Sidebar */}
            <aside className="glass-panel" style={{
                width: '260px',
                margin: '16px',
                padding: '24px',
                display: 'flex',
                flexDirection: 'column',
                position: 'sticky',
                top: '16px',
                height: 'calc(100vh - 32px)',
                borderRadius: '24px'
            }}>
                <div style={{ display: 'flex', alignItems: 'center', marginBottom: '40px', paddingLeft: '8px' }}>
                    <div style={{ width: '32px', height: '32px', background: 'var(--color-primary)', borderRadius: '8px', marginRight: '12px' }}></div>
                    <h1 style={{ fontSize: '1.25rem', fontWeight: 700, margin: 0, letterSpacing: '-0.5px', color: 'var(--color-text-main)' }}>CloudWatch</h1>
                </div>

                <nav style={{ flex: 1 }}>
                    <SidebarItem icon={LayoutDashboard} label="Dashboard" to="/" />
                    <SidebarItem icon={Activity} label="Analytics" to="/analytics" />
                    <SidebarItem icon={Server} label="Instances" to="/instances" />
                    <SidebarItem icon={Settings} label="Settings" to="/settings" />
                </nav>

                <div className="glass-panel" style={{ padding: '16px', borderRadius: '16px', background: 'rgba(255,255,255,0.03)' }}>
                    <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', marginBottom: '8px' }}>STATUS</div>
                    <div style={{ display: 'flex', alignItems: 'center', color: 'var(--color-success)', fontSize: '0.875rem' }}>
                        <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--color-success)', marginRight: '8px' }}></div>
                        System Online
                    </div>
                </div>
            </aside>

            {/* Main Content */}
            <main style={{ flex: 1, padding: '16px 32px 16px 0', overflowY: 'auto' }}>
                <header style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: '32px',
                    padding: '16px 0'
                }}>
                    <div>
                        <h2 style={{ margin: 0, fontSize: '1.5rem', fontWeight: 600, color: 'var(--color-text-main)' }}>Overview</h2>
                        <p style={{ margin: '4px 0 0', color: 'var(--color-text-muted)' }}>Welcome back, Admin</p>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                        <div className="glass-panel" style={{ padding: '10px', borderRadius: '50%', cursor: 'pointer', display: 'flex', position: 'relative' }}>
                            <Bell size={20} color="var(--color-text-muted)" />
                            <div style={{ position: 'absolute', top: '10px', right: '10px', width: '8px', height: '8px', background: 'var(--color-danger)', borderRadius: '50%', border: '2px solid var(--bg-card)' }}></div>
                        </div>
                    </div>
                </header>

                {children}
            </main>
        </div>
    );
};

export default Layout;
