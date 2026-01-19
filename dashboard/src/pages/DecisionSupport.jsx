import React, { useMemo, useState } from 'react';
import { useData } from '../context/DataContext';
import { Filter, CheckCircle, AlertTriangle } from 'lucide-react';

const DecisionSupport = () => {
    const { recommendations, loading } = useData();
    const [filterPriority, setFilterPriority] = useState('All');

    const filteredRecs = useMemo(() => {
        if (!recommendations) return [];
        if (filterPriority === 'All') return recommendations;
        return recommendations.filter(r => r.Priority === filterPriority);
    }, [recommendations, filterPriority]);

    if (loading) return <div>Loading Recommendations...</div>;

    return (
        <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>Decision Support System</h2>

                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', backgroundColor: 'white', padding: '8px 16px', borderRadius: '8px', border: '1px solid #000000' }}>
                    <Filter size={16} color="#000000" />
                    <select
                        value={filterPriority}
                        onChange={(e) => setFilterPriority(e.target.value)}
                        style={{ border: 'none', outline: 'none', fontSize: '0.9rem', color: '#000000', fontWeight: '600' }}
                    >
                        <option value="All">All Priorities</option>
                        <option value="Critical">Critical</option>
                        <option value="High">High</option>
                        <option value="Medium">Medium</option>
                    </select>
                </div>
            </div>

            <div style={{ display: 'grid', gap: '16px' }}>
                {filteredRecs.map((rec, index) => (
                    <div key={index} style={{
                        backgroundColor: 'white',
                        padding: '20px',
                        borderRadius: '12px',
                        boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
                        borderLeft: `4px solid ${rec.Priority === 'Critical' ? '#ef4444' :
                            rec.Priority === 'High' ? '#f97316' : '#3b82f6'
                            }`,
                        display: 'flex',
                        alignItems: 'start',
                        gap: '16px'
                    }}>
                        <div style={{
                            padding: '8px',
                            borderRadius: '50%',
                            backgroundColor: rec.Priority === 'Critical' ? '#fee2e2' : '#eff6ff'
                        }}>
                            {rec.Priority === 'Critical' ? <AlertTriangle size={20} color="#b91c1c" /> : <CheckCircle size={20} color="#1d4ed8" />}
                        </div>

                        <div style={{ flex: 1 }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                                <h3 style={{ fontSize: '1.1rem', fontWeight: '600', color: '#111827', margin: 0 }}>
                                    {rec.Region}
                                </h3>
                                <span style={{
                                    fontSize: '0.8rem',
                                    fontWeight: '600',
                                    padding: '2px 8px',
                                    borderRadius: '12px',
                                    backgroundColor: '#f3f4f6',
                                    color: '#4b5563'
                                }}>
                                    {rec.Priority} Priority
                                </span>
                            </div>

                            <p style={{ margin: '0 0 8px 0', color: '#000000', fontSize: '0.95rem' }}>
                                <strong>Issue:</strong> {rec.Issue}
                            </p>
                            <p style={{ margin: '0', color: '#000000', fontSize: '0.9rem', fontStyle: 'italic', fontWeight: '500' }}>
                                Recommended Action: {rec.Recommendation}
                            </p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default DecisionSupport;
