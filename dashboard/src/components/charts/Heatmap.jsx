import React from 'react';
import PropTypes from 'prop-types';

const Heatmap = ({ data, title, subtitle }) => {
    // Simple Grid-based Heatmap (e.g., states vs days of week, or just a grid of districts)
    // For this demo, let's visualize Intensity Score for top districts in a compact grid

    const getColor = (value) => {
        // Assumption: value is 0-100 or mapped to a range
        const opacity = Math.min(Math.max(value / 1000, 0.1), 1);
        return `rgba(211, 47, 47, ${opacity})`; // UIDAI Red with variable opacity
    };

    return (
        <div style={{ backgroundColor: 'white', padding: '24px', borderRadius: '12px', boxShadow: '0 2px 6px rgba(0,0,0,0.05)' }}>
            {title && <h3 style={{ fontSize: '1.1rem', fontWeight: 'bold', marginBottom: '4px', color: '#374151' }}>{title}</h3>}
            {subtitle && <p style={{ fontSize: '0.85rem', color: '#6b7280', marginBottom: '20px' }}>{subtitle}</p>}

            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(60px, 1fr))',
                gap: '4px'
            }}>
                {data.slice(0, 80).map((item, i) => (
                    <div
                        key={i}
                        title={`${item.district}: ${Math.round(item.intensity_score)}`}
                        style={{
                            aspectRatio: '1',
                            backgroundColor: getColor(item.intensity_score),
                            borderRadius: '2px',
                            cursor: 'pointer',
                            transition: 'transform 0.1s',
                        }}
                        onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.2)'}
                        onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
                    ></div>
                ))}
            </div>

            <div style={{ marginTop: '16px', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.75rem', color: '#6b7280' }}>
                <span>Low Intensity</span>
                <div style={{
                    flex: 1,
                    height: '8px',
                    borderRadius: '4px',
                    background: 'linear-gradient(to right, rgba(211, 47, 47, 0.1), rgba(211, 47, 47, 1))'
                }}></div>
                <span>High Intensity</span>
            </div>
        </div>
    );
};

Heatmap.propTypes = {
    data: PropTypes.array.isRequired,
    title: PropTypes.string,
    subtitle: PropTypes.string
};

export default Heatmap;
