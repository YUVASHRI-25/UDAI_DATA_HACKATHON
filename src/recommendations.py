import pandas as pd

def generate_recommendations(df, anomalies, inactive_districts):
    """
    Generate actionable recommendations based on analytics.
    """
    recommendations = []
    
    # 1. Rule: High Growth Enrolment -> Recommend New Centers
    # Filter for latest date to ensure relevance
    latest_date = df['date'].max()
    latest_df = df[df['date'] == latest_date]
    
    # Identify high growth districts (using the column created in prediction pipeline)
    # Re-using the logic if column exists
    if 'total_enrolment_wow_growth' in latest_df.columns:
        high_growth = latest_df[
            (latest_df['total_enrolment'] > 100) & 
            (latest_df['total_enrolment_wow_growth'] > 0.20)
        ]
        
        for _, row in high_growth.iterrows():
            recommendations.append({
                'Region': f"{row['district']}, {row['state']}",
                'Issue': 'High Enrolment Growth Rate (>20% WoW)',
                'Recommendation': 'Deploy additional mobile enrolment units or open temporary center.',
                'Priority': 'High'
            })
            
    # 2. Rule: Infrastructure Gap (High Biometric Volume but potential bottlenecks)
    # Heuristic: High biometric updates
    high_bio = latest_df[latest_df['total_biometric_updates'] > 500] # threshold
    for _, row in high_bio.iterrows():
        recommendations.append({
            'Region': f"{row['district']}, {row['state']}",
            'Issue': 'High Biometric Update Volume',
            'Recommendation': 'Ensure biometric devices are calibrated and backup devices are available.',
            'Priority': 'Medium'
        })
        
    # 3. Rule: Zero Activity (Digitally Excluded)
    for _, row in inactive_districts.iterrows():
        recommendations.append({
            'Region': f"{row['district']}, {row['state']}",
            'Issue': 'Persistent Zero Activity (7+ days)',
            'Recommendation': 'Investigate centre availability or connectivity issues. Dispatch inspection team.',
            'Priority': 'Critical'
        })
        
    # 4. Rule: Anomaly (Sudden Drop)
    # Using the passed anomalies dataframe
    # Filter for 'Drop' type and recent date
    if not anomalies.empty:
        drops = anomalies[(anomalies['anomaly_type'] == 'Drop') & (anomalies['date'] == latest_date)]
        for _, row in drops.iterrows():
             recommendations.append({
                'Region': f"{row['district']}, {row['state']}",
                'Issue': f"Sudden Drop in {row.name if isinstance(row.name, str) else 'Activity'}", # Row name might not be metric
                'Recommendation': 'Check for local holiday vs system outage.',
                'Priority': 'High'
            })

    return pd.DataFrame(recommendations)

def save_recommendations(recommendations_df, filepath):
    if not recommendations_df.empty:
        recommendations_df.to_json(filepath, orient='records', indent=4)
        print(f"Recommendations saved to {filepath}")
    else:
        print("No recommendations generated.")
