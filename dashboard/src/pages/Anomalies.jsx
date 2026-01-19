import React from 'react';
import { useData } from '../context/DataContext';
import { AlertTriangle, AlertOctagon, Activity } from 'lucide-react';
import MetricCard from '../components/charts/MetricCard';

const Anomalies = () => {
    const { enrolmentAnomalies, biometricAnomalies, inactiveDistricts, loading } = useData();

    if (loading) return <div>Loading Anomalies...</div>;

    const enrolmentSpikes = enrolmentAnomalies?.filter(a => a.anomaly_type === 'Spike') || [];
    const enrolmentDrops = enrolmentAnomalies?.filter(a => a.anomaly_type === 'Drop') || [];
    const inactiveCount = inactiveDistricts?.length || 0;

    return (
        <div>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '24px' }}>Alerts & Anomalies</h2>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '20px', marginBottom: '32px' }}>
                <MetricCard
                    title="Enrolment Spikes"
                    value={enrolmentSpikes.length}
                    subtext="Sudden high volume"
                    icon={Activity}
                    color="#f59e0b"
                />
                <MetricCard
                    title="Enrolment Drops"
                    value={enrolmentDrops.length}
                    subtext="Sudden volume drop"
                    icon={AlertTriangle}
                    color="#ef4444"
                />
                <MetricCard
                    title="Zero Activity Districts"
                    value={inactiveCount}
                    subtext="No activity in 7+ days"
                    icon={AlertOctagon}
                    color="#b91c1c"
                />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
                {/* Enrolment Anomalies Table */}
                <div style={{ backgroundColor: 'white', padding: '24px', borderRadius: '12px', boxShadow: '0 2px 6px rgba(0,0,0,0.05)' }}>
                    <h3 style={{ fontSize: '1.1rem', marginBottom: '16px', color: '#b91c1c', fontWeight: 'bold' }}>Enrolment Anomalies</h3>
                    <div style={{ maxHeight: '400px', overflowY: 'auto' }}>
                        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.9rem', color: '#000000' }}>
                            <thead style={{ position: 'sticky', top: 0, backgroundColor: 'white' }}>
                                <tr style={{ borderBottom: '2px solid #000000', color: '#000000' }}>
                                    <th style={{ padding: '8px' }}>Date</th>
                                    <th style={{ padding: '8px' }}>Region</th>
                                    <th style={{ padding: '8px' }}>Type</th>
                                    <th style={{ padding: '8px' }}>Z-Score</th>
                                </tr>
                            </thead>
                            <tbody>
                                {enrolmentAnomalies?.slice(0, 50).map((row, i) => (
                                    <tr key={i} style={{ borderBottom: '1px solid #f9fafb' }}>
                                        <td style={{ padding: '8px' }}>{row.date}</td>
                                        <td style={{ padding: '8px' }}>{row.district}, {row.state}</td>
                                        <td style={{ padding: '8px' }}>
                                            <span style={{
                                                color: row.anomaly_type === 'Spike' ? '#ed8936' : '#e53e3e',
                                                fontWeight: '600'
                                            }}>
                                                {row.anomaly_type}
                                            </span>
                                        </td>
                                        <td style={{ padding: '8px' }}>{parseFloat(row.z_score).toFixed(2)}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Inactive Districts Table */}
                <div style={{ backgroundColor: 'white', padding: '24px', borderRadius: '12px', boxShadow: '0 2px 6px rgba(0,0,0,0.05)' }}>
                    <h3 style={{ fontSize: '1.1rem', marginBottom: '16px', color: '#7f1d1d', fontWeight: 'bold' }}>Zero Activity Regions (Critical)</h3>
                    <div style={{ maxHeight: '400px', overflowY: 'auto' }}>
                        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.9rem', color: '#000000' }}>
                            <thead style={{ position: 'sticky', top: 0, backgroundColor: 'white' }}>
                                <tr style={{ borderBottom: '2px solid #000000', color: '#000000' }}>
                                    <th style={{ padding: '8px' }}>State</th>
                                    <th style={{ padding: '8px' }}>District</th>
                                    <th style={{ padding: '8px' }}>Issue</th>
                                </tr>
                            </thead>
                            <tbody>
                                {inactiveDistricts?.map((row, i) => (
                                    <tr key={i} style={{ borderBottom: '1px solid #f9fafb' }}>
                                        <td style={{ padding: '8px' }}>{row.state}</td>
                                        <td style={{ padding: '8px' }}>{row.district}</td>
                                        <td style={{ padding: '8px', color: '#b91c1c' }}>{row.issue}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Anomalies;
