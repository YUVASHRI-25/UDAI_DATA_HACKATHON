import React from 'react';
import { useData } from '../context/DataContext';
import MetricCard from '../components/charts/MetricCard';
import { Users, Fingerprint, Activity, AlertCircle } from 'lucide-react';

const Overview = () => {
    const {
        enrolmentAnomalies,
        biometricAnomalies,
        recommendations,
        hotspots,
        loading
    } = useData();

    if (loading) return <div style={{ padding: '20px' }}>Loading Dashboard Data...</div>;

    // Calculate high-level stats (Simple aggregation for demo)
    const totalAlerts = (enrolmentAnomalies?.length || 0) + (biometricAnomalies?.length || 0);
    const criticalRecs = recommendations?.filter(r => r.Priority === 'Critical').length || 0;
    const highGrowthDistricts = hotspots?.length || 0;

    return (
        <div>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '24px', color: '#111' }}>Dashboard Overview</h2>

            {/* Metric Cards Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '20px', marginBottom: '32px' }}>
                <MetricCard
                    title="Total Anomalies Detected"
                    value={totalAlerts}
                    subtext="Enrolment & Biometric spikes"
                    icon={Activity}
                    color="#f59e0b"
                />
                <MetricCard
                    title="Critical Action Items"
                    value={criticalRecs}
                    subtext="Require immediate attention"
                    icon={AlertCircle}
                    color="#ef4444"
                />
                <MetricCard
                    title="Emerging Hotspots"
                    value={highGrowthDistricts}
                    trend="up"
                    trendValue="+12%"
                    subtext="Districts with >20% growth"
                    icon={Users}
                    color="#10b981"
                />
                <MetricCard
                    title="Biometric Updates"
                    value="12.4M"
                    trend="up"
                    trendValue="+5.2%"
                    subtext="National weekly volume"
                    icon={Fingerprint}
                    color="#6366f1"
                />
            </div>

            {/* Recommendations Preview */}
            <div style={{ backgroundColor: 'white', padding: '24px', borderRadius: '12px', boxShadow: '0 2px 6px rgba(0,0,0,0.05)' }}>
                <h3 style={{ fontSize: '1.1rem', fontWeight: 'bold', marginBottom: '16px', color: '#000000' }}>
                    Recent Actionable Recommendations
                </h3>

                <div style={{ overflowX: 'auto' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                        <thead>
                            <tr style={{ borderBottom: '2px solid #000000', color: '#000000', fontSize: '0.9rem', fontWeight: 'bold' }}>
                                <th style={{ padding: '12px' }}>Priority</th>
                                <th style={{ padding: '12px' }}>Region</th>
                                <th style={{ padding: '12px' }}>Issue Identified</th>
                                <th style={{ padding: '12px' }}>Recommendation</th>
                            </tr>
                        </thead>
                        <tbody>
                            {recommendations?.slice(0, 5).map((rec, index) => (
                                <tr key={index} style={{ borderBottom: '1px solid #f9fafb' }}>
                                    <td style={{ padding: '12px' }}>
                                        <span style={{
                                            padding: '4px 8px',
                                            borderRadius: '12px',
                                            fontSize: '0.75rem',
                                            fontWeight: '600',
                                            backgroundColor: rec.Priority === 'Critical' ? '#fee2e2' : rec.Priority === 'High' ? '#ffedd5' : '#e0e7ff',
                                            color: rec.Priority === 'Critical' ? '#991b1b' : rec.Priority === 'High' ? '#9a3412' : '#3730a3'
                                        }}>
                                            {rec.Priority}
                                        </span>
                                    </td>
                                    <td style={{ padding: '12px', fontWeight: '500' }}>{rec.Region}</td>
                                    <td style={{ padding: '12px', color: '#000000', fontWeight: '500' }}>{rec.Issue}</td>
                                    <td style={{ padding: '12px', color: '#000000', fontWeight: '500' }}>{rec.Recommendation}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default Overview;
