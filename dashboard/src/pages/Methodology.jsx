import React from 'react';

const Methodology = () => {
    return (
        <div style={{ maxWidth: '1000px', width: '100%' }}>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '24px', color: '#000000' }}>Methodology & Logic</h2>

            <div style={{ backgroundColor: 'white', padding: '32px', borderRadius: '12px', boxShadow: '0 2px 6px rgba(0,0,0,0.05)' }}>
                <section style={{ marginBottom: '32px' }}>
                    <h3 style={{ fontSize: '1.2rem', fontWeight: '700', color: '#000000', marginBottom: '12px' }}>
                        1. Feature Engineering
                    </h3>
                    <p style={{ color: '#000000', lineHeight: '1.6', fontWeight: '500' }}>
                        We process raw daily transactional data to compute:
                    </p>
                    <ul style={{ paddingLeft: '20px', color: '#000000', marginTop: '8px', fontWeight: '500' }}>
                        <li><strong>Moving Averages (7-day, 30-day)</strong>: To smooth out daily volatility and identify trends.</li>
                        <li><strong>Growth Rates (WoW, MoM)</strong>: To detect rapid surges or declines in enrolment activity.</li>
                        <li><strong>Intensity Score</strong>: A weighted index combining Enrolments (1.5x) and Updates (1.0x) to rank district workload.</li>
                    </ul>
                </section>

                <section style={{ marginBottom: '32px' }}>
                    <h3 style={{ fontSize: '1.2rem', fontWeight: '600', color: '#111827', marginBottom: '12px' }}>
                        2. Anomaly Detection Logic
                    </h3>
                    <p style={{ color: '#4b5563', lineHeight: '1.6' }}>
                        Our system uses statistical methods to flag irregularities:
                    </p>
                    <ul style={{ paddingLeft: '20px', color: '#4b5563', marginTop: '8px' }}>
                        <li><strong>Volume Spikes</strong>: Flagged when daily volume exceeds 3 standard deviations (Z-Score {'>'} 3) above the rolling mean.</li>
                        <li><strong>Zero Activity</strong>: Districts showing 0 enrolments and 0 updates for 7 consecutive days are marked as "Critical Service Gaps".</li>
                    </ul>
                </section>

                <section style={{ marginBottom: '32px' }}>
                    <h3 style={{ fontSize: '1.2rem', fontWeight: '600', color: '#111827', marginBottom: '12px' }}>
                        3. Demand Forecasting
                    </h3>
                    <p style={{ color: '#4b5563', lineHeight: '1.6' }}>
                        We project future demand using a slope-based trend model adjusted for short-term historical patterns. This predicts expected center footfall for the next 7 and 30 days.
                    </p>
                </section>

                <section>
                    <h3 style={{ fontSize: '1.2rem', fontWeight: '600', color: '#111827', marginBottom: '12px' }}>
                        4. Recommendation Engine
                    </h3>
                    <p style={{ color: '#4b5563', lineHeight: '1.6' }}>
                        Rule-based logic converts analytics into actionable advice:
                    </p>
                    <ul style={{ paddingLeft: '20px', color: '#4b5563', marginTop: '8px' }}>
                        <li><strong>High Growth ({'>'}20%)</strong> -&gt; Deploy Mobile Units.</li>
                        <li><strong>Persistent Inactivity</strong> -&gt; Dispatch Inspection Teams.</li>
                        <li><strong>High Biometric Load</strong> -&gt; Ensure Device Calibration.</li>
                    </ul>
                </section>
            </div>
        </div>
    );
};

export default Methodology;
