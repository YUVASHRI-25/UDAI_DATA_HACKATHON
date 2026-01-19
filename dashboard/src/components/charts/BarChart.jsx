import React from 'react';
import {
    BarChart as RechartsBarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    ResponsiveContainer
} from 'recharts';
import PropTypes from 'prop-types';

const BarChart = ({ data, bars, height = 400 }) => {
    return (
        <div style={{ width: '100%', height: height, backgroundColor: 'white', padding: '16px', borderRadius: '12px', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
            <ResponsiveContainer width="100%" height="100%">
                <RechartsBarChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" />
                    <XAxis
                        dataKey="name"
                        tick={{ fill: '#000000', fontSize: 12, fontWeight: '700' }}
                        tickLine={false}
                        axisLine={{ stroke: '#000000' }}
                    />
                    <YAxis
                        tick={{ fill: '#000000', fontSize: 12, fontWeight: '700' }}
                        tickLine={false}
                        axisLine={false}
                    />
                    <Tooltip
                        cursor={{ fill: '#f3f4f6' }}
                        contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}
                    />
                    <Legend wrapperStyle={{ paddingTop: '20px' }} />
                    {bars.map((bar) => (
                        <Bar
                            key={bar.key}
                            dataKey={bar.key}
                            fill={bar.color}
                            name={bar.name}
                            radius={[4, 4, 0, 0]}
                        />
                    ))}
                </RechartsBarChart>
            </ResponsiveContainer>
        </div>
    );
};

BarChart.propTypes = {
    data: PropTypes.array.isRequired,
    bars: PropTypes.arrayOf(PropTypes.shape({
        key: PropTypes.string.isRequired,
        color: PropTypes.string.isRequired,
        name: PropTypes.string.isRequired
    })).isRequired,
    height: PropTypes.number
};

export default BarChart;
