import React from 'react';
import { ArrowUp, ArrowDown, HelpCircle } from 'lucide-react';
import PropTypes from 'prop-types';

const MetricCard = ({ title, value, subtext, trend, trendValue, icon: Icon, color }) => {
    const isPositive = trend === 'up';

    return (
        <div style={{
            backgroundColor: 'white',
            borderRadius: '12px',
            padding: '20px',
            boxShadow: '0 2px 6px rgba(0,0,0,0.05)',
            display: 'flex',
            flexDirection: 'column',
            gap: '8px',
            borderLeft: `4px solid ${color || '#3b82f6'}`
        }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h3 style={{ fontSize: '0.9rem', color: '#000000', margin: 0, fontWeight: '700' }}>{title}</h3>
                {Icon && <Icon size={20} color={color || '#3b82f6'} />}
            </div>

            <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px' }}>
                <h2 style={{ fontSize: '1.8rem', fontWeight: 'bold', margin: 0, color: '#1f2937' }}>{value}</h2>
            </div>

            {(trendValue) && (
                <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.85rem' }}>
                    {isPositive ? <ArrowUp size={14} color="#10b981" /> : <ArrowDown size={14} color="#ef4444" />}
                    <span style={{ color: isPositive ? '#065f46' : '#991b1b', fontWeight: '800' }}>
                        {trendValue}
                    </span>
                    <span style={{ color: '#000000', fontWeight: '500' }}>vs last week</span>
                </div>
            )}

            {subtext && <p style={{ fontSize: '0.8rem', color: '#374151', margin: 0, fontWeight: '500' }}>{subtext}</p>}
        </div>
    );
};

MetricCard.propTypes = {
    title: PropTypes.string.isRequired,
    value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
    subtext: PropTypes.string,
    trend: PropTypes.oneOf(['up', 'down', 'neutral']),
    trendValue: PropTypes.string,
    icon: PropTypes.elementType,
    color: PropTypes.string
};

export default MetricCard;
