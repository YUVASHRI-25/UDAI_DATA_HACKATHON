import React, { useMemo, useState } from 'react';
import { useData } from '../context/DataContext';
import LineChart from '../components/charts/LineChart';
import MetricCard from '../components/charts/MetricCard';
import { Filter, RefreshCw, Fingerprint, FileText } from 'lucide-react';

const UpdateAnalytics = () => {
    const { rawData, loading } = useData();
    const [selectedState, setSelectedState] = useState('All');

    const chartData = useMemo(() => {
        if (!rawData) return [];

        let filteredData = rawData;
        if (selectedState !== 'All') {
            filteredData = rawData.filter(d => d.state === selectedState);
        }

        const aggregated = filteredData.reduce((acc, curr) => {
            const date = curr.date;
            if (!acc[date]) {
                acc[date] = { date, total_demographic: 0, total_biometric: 0 };
            }
            acc[date].total_demographic += (curr.total_demographic_updates || 0);
            acc[date].total_biometric += (curr.total_biometric_updates || 0);
            return acc;
        }, {});

        return Object.values(aggregated).sort((a, b) => new Date(a.date) - new Date(b.date));
    }, [rawData, selectedState]);

    const states = useMemo(() => {
        if (!rawData) return [];
        return ['All', ...new Set(rawData.map(d => d.state))].sort();
    }, [rawData]);

    // Calculate Totals for Cards
    const totalStats = useMemo(() => {
        if (!chartData.length) return { demo: 0, bio: 0 };
        return chartData.reduce((acc, curr) => ({
            demo: acc.demo + curr.total_demographic,
            bio: acc.bio + curr.total_biometric
        }), { demo: 0, bio: 0 });
    }, [chartData]);

    if (loading) return <div>Loading Analytics...</div>;

    return (
        <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>Update Analytics</h2>

                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', backgroundColor: 'white', padding: '8px 16px', borderRadius: '8px', border: '1px solid #000000' }}>
                    <Filter size={16} color="#000000" />
                    <select
                        value={selectedState}
                        onChange={(e) => setSelectedState(e.target.value)}
                        style={{ border: 'none', outline: 'none', fontSize: '0.9rem', color: '#000000', fontWeight: '600' }}
                    >
                        {states.map(state => <option key={state} value={state}>{state}</option>)}
                    </select>
                </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '20px', marginBottom: '32px' }}>
                <MetricCard
                    title="Total Demographic Updates"
                    value={totalStats.demo.toLocaleString()}
                    subtext="Name, Address, DOB changes"
                    icon={FileText}
                    color="#8b5cf6"
                />
                <MetricCard
                    title="Total Biometric Updates"
                    value={totalStats.bio.toLocaleString()}
                    subtext="Photo, Iris, Fingerprint"
                    icon={Fingerprint}
                    color="#ec4899"
                />
            </div>

            <div style={{ marginBottom: '32px' }}>
                <h3 style={{ fontSize: '1.1rem', marginBottom: '16px', color: '#000000', fontWeight: 'bold' }}>Update Trends</h3>
                <LineChart
                    data={chartData}
                    lines={[
                        { key: 'total_demographic', color: '#8b5cf6', name: 'Demographic Updates' },
                        { key: 'total_biometric', color: '#ec4899', name: 'Biometric Updates' }
                    ]}
                />
            </div>
        </div>
    );
};

export default UpdateAnalytics;
