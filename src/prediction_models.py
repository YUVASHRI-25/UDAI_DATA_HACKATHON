import pandas as pd
import numpy as np

def simple_forecast(df, metric, horizon_days=7):
    """
    Project future values based on recent trend (slope).
    Model: Forecast(t+k) = Current(t) + (Slope * k)
    Slope is calculated over the last 7 days.
    """
    # Calculate slope: (Current - Value_7_days_ago) / 7
    # We use valid lag features created in feature_engineering or calculate them here
    
    current_val = df[metric]
    lag_7_val = df.groupby(['state', 'district'])[metric].shift(7)
    
    slope = (current_val - lag_7_val) / 7.0
    slope = slope.fillna(0) # If no history, assume flat trend
    
    # Forecast
    forecast = current_val + (slope * horizon_days)
    
    # Clip negative forecasts to 0
    forecast = forecast.clip(lower=0)
    
    return forecast

def predict_demand(df):
    """
    Forecast Enrolment and Update demand for next 7 and 30 days.
    """
    # Forecast Enrolment
    df['enrolment_forecast_7d'] = simple_forecast(df, 'total_enrolment', 7)
    df['enrolment_forecast_30d'] = simple_forecast(df, 'total_enrolment', 30)
    
    # Forecast Updates (Demographic + Biometric)
    df['update_forecast_7d'] = simple_forecast(df, 'total_demographic_updates', 7) + simple_forecast(df, 'total_biometric_updates', 7)
    df['update_forecast_30d'] = simple_forecast(df, 'total_demographic_updates', 30) + simple_forecast(df, 'total_biometric_updates', 30)
    
    return df

def identify_high_growth_districts(df, min_volume=100, growth_threshold=0.2):
    """
    Identify districts with high recent growth.
    Criteria:
    1. Current volume > min_volume (to avoid noise from low-volume districts)
    2. WoW Growth > growth_threshold (20%)
    """
    # Ensure growth columns exist (calculated in feature engineering)
    if 'total_enrolment_wow_growth' not in df.columns:
        raise ValueError("Growth columns missing. Run feature_engineering first.")
        
    hotspots = df[
        (df['total_enrolment'] > min_volume) & 
        (df['total_enrolment_wow_growth'] > growth_threshold)
    ][['state', 'district', 'date', 'total_enrolment', 'total_enrolment_wow_growth']].copy()
    
    hotspots['risk_flag'] = 'High Growth - Enrolment Surge'
    
    return hotspots

def run_prediction_pipeline(df):
    """
    Run all prediction steps.
    """
    print("Running demand forecasting...")
    df = predict_demand(df)
    
    print("Identifying high growth hotspots...")
    # We typically analyze the *latest* date for hotspots
    latest_date = df['date'].max()
    latest_df = df[df['date'] == latest_date]
    hotspots = identify_high_growth_districts(latest_df)
    
    print("Prediction pipeline complete.")
    return df, hotspots
