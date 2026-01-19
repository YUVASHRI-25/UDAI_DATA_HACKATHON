import React, { useMemo, useState } from 'react';
import { useData } from '../context/DataContext';
import { ArrowDown, Map as MapIcon, BarChart3, Grid3X3 } from 'lucide-react';
import BarChart from '../components/charts/BarChart';
import Heatmap from '../components/charts/Heatmap';

const RegionalComp = () => {
    const { rawData, loading } = useData();
    const [sortField, setSortField] = useState('intensity_score');
    const [view, setView] = useState('table'); // 'table', 'chart', 'heatmap'

    const districtStats = useMemo(() => {
        if (!rawData) return [];

        const aggregated = rawData.reduce((acc, curr) => {
            const key = `${curr.state}-${curr.district}`;
            if (!acc[key]) {
                acc[key] = {
                    name: curr.district,
                    state: curr.state,
                    district: curr.district,
                    total_enrolment: 0,
                    total_updates: 0,
                    intensity_score: 0
                };
            }
            acc[key].total_enrolment += (curr.total_enrolment || 0);
            acc[key].total_updates += (curr.total_demographic_updates || 0) + (curr.total_biometric_updates || 0);
            acc[key].intensity_score += (curr.intensity_score || 0);
            return acc;
        }, {});

        return Object.values(aggregated).sort((a, b) => b[sortField] - a[sortField]);
    }, [rawData, sortField]);

    if (loading) return <div style={{ padding: '20px' }}>Loading Regional Data...</div>;

    return (
        <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '24px' }}>
                <div>
                    <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', margin: '0 0 4px 0' }}>Regional Comparison</h2>
                    <p style={{ color: '#6b7280', margin: 0 }}>Analyzing activity distribution across districts.</p>
                </div>

                <div style={{ display: 'flex', gap: '8px', backgroundColor: '#f3f4f6', padding: '4px', borderRadius: '8px' }}>
                    <button
                        onClick={() => setView('table')}
                        style={{
                            display: 'flex', alignItems: 'center', gap: '6px', padding: '6px 12px', borderRadius: '6px', border: 'none', cursor: 'pointer',
                            backgroundColor: view === 'table' ? 'white' : 'transparent',
                            boxShadow: view === 'table' ? '0 1px 3px rgba(0,0,0,0.1)' : 'none',
                            color: view === 'table' ? '#111827' : '#6b7280'
                        }}
                    >
                        <Grid3X3 size={16} /> Table
                    </button>
                    <button
                        onClick={() => setView('chart')}
                        style={{
                            display: 'flex', alignItems: 'center', gap: '6px', padding: '6px 12px', borderRadius: '6px', border: 'none', cursor: 'pointer',
                            backgroundColor: view === 'chart' ? 'white' : 'transparent',
                            boxShadow: view === 'chart' ? '0 1px 3px rgba(0,0,0,0.1)' : 'none',
                            color: view === 'chart' ? '#111827' : '#6b7280'
                        }}
                    >
                        <BarChart3 size={16} /> Chart
                    </button>
                    <button
                        onClick={() => setView('heatmap')}
                        style={{
                            display: 'flex', alignItems: 'center', gap: '6px', padding: '6px 12px', borderRadius: '6px', border: 'none', cursor: 'pointer',
                            backgroundColor: view === 'heatmap' ? 'white' : 'transparent',
                            boxShadow: view === 'heatmap' ? '0 1px 3px rgba(0,0,0,0.1)' : 'none',
                            color: view === 'heatmap' ? '#111827' : '#6b7280'
                        }}
                    >
                        <MapIcon size={16} /> Heatmap
                    </button>
                </div>
            </div>

            {view === 'chart' && (
                <div style={{ marginBottom: '32px' }}>
                    <h3 style={{ fontSize: '1.1rem', marginBottom: '16px', color: '#374151' }}>Top Districts by Volume</h3>
                    <BarChart
                        data={districtStats.slice(0, 15)}
                        bars={[
                            { key: 'total_enrolment', color: '#1d4ed8', name: 'Total Enrolment' },
                            { key: 'total_updates', color: '#8b5cf6', name: 'Total Updates' }
                        ]}
                    />
                </div>
            )}

            {view === 'heatmap' && (
                <div style={{ marginBottom: '32px' }}>
                    <Heatmap
                        data={districtStats}
                        title="Geospatial Intensity Distribution"
                        subtitle="Each cell represents a district, colored by cumulative activity score."
                    />
                </div>
            )}

            {view === 'table' && (
                <div style={{ backgroundColor: 'white', borderRadius: '12px', boxShadow: '0 2px 6px rgba(0,0,0,0.05)', overflow: 'hidden' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                        <thead style={{ backgroundColor: '#f9fafb', borderBottom: '2px solid #e5e7eb' }}>
                            <tr>
                                <th style={{ padding: '16px', fontWeight: '600', color: '#374151' }}>Rank</th>
                                <th style={{ padding: '16px', fontWeight: '600', color: '#374151' }}>State</th>
                                <th style={{ padding: '16px', fontWeight: '600', color: '#374151' }}>District</th>
                                <th
                                    style={{ padding: '16px', fontWeight: '600', color: '#374151', cursor: 'pointer' }}
                                    onClick={() => setSortField('total_enrolment')}
                                >
                                    Enrolments {sortField === 'total_enrolment' && <ArrowDown size={14} />}
                                </th>
                                <th
                                    style={{ padding: '16px', fontWeight: '600', color: '#374151', cursor: 'pointer' }}
                                    onClick={() => setSortField('total_updates')}
                                >
                                    Updates {sortField === 'total_updates' && <ArrowDown size={14} />}
                                </th>
                                <th
                                    style={{ padding: '16px', fontWeight: '600', color: '#374151', cursor: 'pointer' }}
                                    onClick={() => setSortField('intensity_score')}
                                >
                                    Intensity {sortField === 'intensity_score' && <ArrowDown size={14} />}
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            {districtStats.slice(0, 50).map((district, index) => (
                                <tr key={`${district.state}-${district.district}`} style={{ borderBottom: '1px solid #f3f4f6' }}>
                                    <td style={{ padding: '16px', color: '#6b7280' }}>#{index + 1}</td>
                                    <td style={{ padding: '16px', fontWeight: '500' }}>{district.state}</td>
                                    <td style={{ padding: '16px', color: '#111827' }}>{district.district}</td>
                                    <td style={{ padding: '16px', color: '#4b5563' }}>{district.total_enrolment.toLocaleString()}</td>
                                    <td style={{ padding: '16px', color: '#4b5563' }}>{district.total_updates.toLocaleString()}</td>
                                    <td style={{ padding: '16px', fontWeight: '600', color: '#d32f2f' }}>{Math.round(district.intensity_score).toLocaleString()}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
};

export default RegionalComp;
