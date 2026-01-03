import React from 'react';
import Layout from '../components/Layout';
import InstanceList from '../components/InstanceList';

const Instances: React.FC = () => {
    return (
        <Layout>
            <div className="dashboard-grid">
                <div className="full-width" style={{ minHeight: '80vh' }}>
                    <h2 style={{ marginBottom: '20px', color: 'var(--color-text-main)' }}>Managed Instances</h2>
                    <InstanceList />
                </div>
            </div>
        </Layout>
    );
};

export default Instances;
