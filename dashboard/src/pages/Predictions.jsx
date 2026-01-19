import React, { useMemo, useState } from 'react';
import { useData } from '../context/DataContext';
import LineChart from '../components/charts/LineChart';
import { Filter } from 'lucide-react';

const Predictions = () => {
    const { forecasts, loading } = useData();
    const [selectedState, setSelectedState] = useState('All');

    const chartData = useMemo(() => {
        if (!forecasts) return [];

        let filteredData = forecasts;
        if (selectedState !== 'All') {
            filteredData = forecasts.filter(d => d.state === selectedState);
        }

        // Aggregate Forecasts
        const aggregated = filteredData.reduce((acc, curr) => {
            const date = curr.date;
            if (!acc[date]) {
                acc[date] = { date, enrolment_forecast_7d: 0, enrolment_forecast_30d: 0, update_forecast_7d: 0 };
            }
            acc[date].enrolment_forecast_7d += (curr.enrolment_forecast_7d || 0);
            acc[date].enrolment_forecast_30d += (curr.enrolment_forecast_30d || 0);
            acc[date].update_forecast_7d += (curr.update_forecast_7d || 0);
            return acc;
        }, {});

        return Object.values(aggregated).sort((a, b) => new Date(a.date) - new Date(b.date));
    }, [forecasts, selectedState]);

    const states = useMemo(() => {
        if (!forecasts) return [];
        return ['All', ...new Set(forecasts.map(d => d.state))].sort();
    }, [forecasts]);

    if (loading) return <div>Loading Predictions...</div>;

    return (
        <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>Demand Forecasting</h2>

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
                <h3 style={{ fontSize: '1.1rem', marginBottom: '16px', color: '#000000', fontWeight: 'bold' }}>Enrolment Demand (Next 7-30 Days)</h3>
                <LineChart
                    data={chartData}
                    lines={[
                        { key: 'enrolment_forecast_7d', color: '#10b981', name: '7-Day Forecast' },
                        { key: 'enrolment_forecast_30d', color: '#3b82f6', name: '30-Day Forecast' }
                    ]}
                />
            </div>

            <div style={{ marginBottom: '32px' }}>
                <h3 style={{ fontSize: '1.1rem', marginBottom: '16px', color: '#000000', fontWeight: 'bold' }}>Update Operations Demand</h3>
                <LineChart
                    data={chartData}
                    lines={[
                        { key: 'update_forecast_7d', color: '#8b5cf6', name: 'Update Forecast (7d)' }
                    ]}
                />
            </div>
        </div>
    );
};

export default Predictions;
