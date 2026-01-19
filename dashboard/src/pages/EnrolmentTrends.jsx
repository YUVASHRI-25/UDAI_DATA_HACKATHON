import React, { useMemo, useState } from 'react';
import { useData } from '../context/DataContext';
import LineChart from '../components/charts/LineChart';
import MetricCard from '../components/charts/MetricCard';
import { Filter, Users } from 'lucide-react';

const EnrolmentTrends = () => {
    const { rawData, forecasts, loading } = useData();
    const [selectedState, setSelectedState] = useState('All');

    const chartData = useMemo(() => {
        if (!rawData) return [];

        let filteredData = rawData;
        if (selectedState !== 'All') {
            filteredData = rawData.filter(d => d.state === selectedState);
        }

        // Aggregating by date
        const aggregated = filteredData.reduce((acc, curr) => {
            const date = curr.date;
            if (!acc[date]) {
                acc[date] = { date, total_enrolment: 0, age_0_5: 0, age_18_greater: 0 };
            }
            acc[date].total_enrolment += (curr.total_enrolment || 0);
            acc[date].age_0_5 += (curr.age_0_5 || 0);
            acc[date].age_18_greater += (curr.age_18_greater || 0);
            return acc;
        }, {});

        return Object.values(aggregated).sort((a, b) => new Date(a.date) - new Date(b.date));
    }, [rawData, selectedState]);

    // Extract unique states for filter
    const states = useMemo(() => {
        if (!rawData) return [];
        return ['All', ...new Set(rawData.map(d => d.state))].sort();
    }, [rawData]);

    if (loading) return <div>Loading Trends...</div>;

    return (
        <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>Enrolment Trends</h2>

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

            <div style={{ marginBottom: '32px' }}>
                <h3 style={{ fontSize: '1.1rem', marginBottom: '16px', color: '#000000', fontWeight: 'bold' }}>Daily Enrolment Volume</h3>
                <LineChart
                    data={chartData}
                    lines={[
                        { key: 'total_enrolment', color: '#3b82f6', name: 'Total Enrolment' },
                        { key: 'age_0_5', color: '#10b981', name: 'Age 0-5' },
                        { key: 'age_18_greater', color: '#f59e0b', name: 'Age > 18' }
                    ]}
                />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
                <div style={{ backgroundColor: 'white', padding: '24px', borderRadius: '12px', border: '1px solid #000000' }}>
                    <h3 style={{ fontSize: '1.1rem', marginBottom: '16px', color: '#000000', fontWeight: 'bold' }}>Key Observations</h3>
                    <ul style={{ paddingLeft: '20px', color: '#000000', fontWeight: '500' }}>
                        <li style={{ marginBottom: '8px' }}>Total enrolment volume shows consistent patterns with predictable weekend dips.</li>
                        <li style={{ marginBottom: '8px' }}>Adult enrolments ({'>'}18) constitute the majority of new registrations.</li>
                        <li style={{ marginBottom: '8px' }}>Child enrolments (0-5) are stable but require targeted camps in rural districts.</li>
                    </ul>
                </div>
            </div>
        </div>
    );
};

export default EnrolmentTrends;
