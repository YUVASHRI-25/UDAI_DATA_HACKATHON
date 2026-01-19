import pandas as pd
import numpy as np

def detect_volume_anomalies(df, metric='total_enrolment', window=30, threshold=3):
    """
    Detect sudden spikes or drops using Rolling Z-Score.
    Z = (Value - RollingMean) / RollingStd
    """
    # Calculate rolling statistics
    rolling_mean = df.groupby(['state', 'district'])[metric].transform(lambda x: x.rolling(window=window, min_periods=window//2).mean())
    rolling_std = df.groupby(['state', 'district'])[metric].transform(lambda x: x.rolling(window=window, min_periods=window//2).std())
    
    # Calculate Z-Score
    # Add small epsilon to std to avoid division by zero
    z_score = (df[metric] - rolling_mean) / (rolling_std + 1e-6)
    
    # Flag Anomalies
    # Spike: Z > 3
    # Drop: Z < -3 (and current value is significantly low, e.g., near 0)
    
    anomalies = df[np.abs(z_score) > threshold].copy()
    
    # Get z-scores for the anomalous rows
    subset_z = z_score.loc[anomalies.index]
    
    anomalies['anomaly_type'] = np.where(subset_z > threshold, 'Spike', 'Drop')
    anomalies['z_score'] = subset_z
    
    return anomalies[['state', 'district', 'date', metric, 'anomaly_type', 'z_score']]

def detect_zero_activity(df, days_threshold=7):
    """
    Detect districts with persistent Zero activity for > N days.
    """
    # Identify days with 0 enrolment/updates
    df['is_zero_activity'] = ((df['total_enrolment'] == 0) & 
                              (df['total_demographic_updates'] == 0) & 
                              (df['total_biometric_updates'] == 0)).astype(int)
    
    # Calculate run-length of zero activity
    # We group by state/district and check consecutive sums
    # A simple way for "latest status": check the sum of 'is_zero_activity' over the last N days
    
    latest_date = df['date'].max()
    df_recent = df[df['date'] > (latest_date - pd.Timedelta(days=days_threshold))]
    
    # Count zero-activity days in the recent window
    zero_counts = df_recent.groupby(['state', 'district'])['is_zero_activity'].sum().reset_index()
    
    # Filter those where count equals the days_threshold (or close to it)
    # Effectively "No activity in the last N days"
    inactive_districts = zero_counts[zero_counts['is_zero_activity'] >= days_threshold].copy()
    inactive_districts['issue'] = 'Persistent Zero Activity'
    
    return inactive_districts

def run_anomaly_pipeline(df):
    """
    Run anomaly detection checks.
    """
    print("Detecting enrolment anomalies...")
    enrolment_anomalies = detect_volume_anomalies(df, 'total_enrolment')
    
    print("Detecting biometric update anomalies...")
    bio_anomalies = detect_volume_anomalies(df, 'total_biometric_updates')
    
    print("Detecting zero-activity regions...")
    inactive_districts = detect_zero_activity(df)
    
    return enrolment_anomalies, bio_anomalies, inactive_districts
