import pandas as pd
import numpy as np

def load_and_preprocess(filepath):
    """
    Load dataset and perform basic preprocessing.
    """
    df = pd.read_csv(filepath)
    df['date'] = pd.to_datetime(df['date'])
    
    # Sort by region and date to ensure correct rolling calculations
    df = df.sort_values(by=['state', 'district', 'date'])
    
    return df

def calculate_trends(df):
    """
    Calculate moving averages and growth rates for enrloments and updates.
    """
    # Define metrics to analyze
    metrics = ['total_enrolment', 'total_demographic_updates', 'total_biometric_updates']
    
    for metric in metrics:
        # 7-day and 30-day Moving Averages per district
        df[f'{metric}_7d_avg'] = df.groupby(['state', 'district'])[metric].transform(lambda x: x.rolling(window=7, min_periods=1).mean())
        df[f'{metric}_30d_avg'] = df.groupby(['state', 'district'])[metric].transform(lambda x: x.rolling(window=30, min_periods=1).mean())
        
        # Week-over-Week (WoW) Growth
        # Compare current day with 7 days ago
        df[f'{metric}_lag_7'] = df.groupby(['state', 'district'])[metric].shift(7)
        df[f'{metric}_wow_growth'] = (df[metric] - df[f'{metric}_lag_7']) / (df[f'{metric}_lag_7'] + 1e-6) # Avoid division by zero
        
        # Month-over-Month (MoM) Growth
        # Compare current day with 30 days ago
        df[f'{metric}_lag_30'] = df.groupby(['state', 'district'])[metric].shift(30)
        df[f'{metric}_mom_growth'] = (df[metric] - df[f'{metric}_lag_30']) / (df[f'{metric}_lag_30'] + 1e-6)

    return df

def add_time_features(df):
    """
    Extract time-related features.
    """
    df['day_of_week'] = df['date'].dt.dayofweek
    df['is_weekend'] = df['day_of_week'].isin([5, 6]).astype(int)
    df['month'] = df['date'].dt.month
    df['day'] = df['date'].dt.day
    return df

def calculate_intensity_score(df):
    """
    Calculate an 'Intensity Score' to rank districts.
    """
    # Normalize metrics to 0-1 range for fair comparison
    # We'll do min-max scaling across the entire dataset or per date?
    # Let's do a simple weighted sum of volumes for now as a raw intensity score
    
    # Weights can be adjusted. Updates might be less 'intense' than new enrolment or vice versa.
    # Assuming Enrolment takes more effort (1.5x) than Update (1.0x).
    
    df['intensity_score'] = (
        df['total_enrolment'] * 1.5 + 
        df['total_demographic_updates'] * 1.0 + 
        df['total_biometric_updates'] * 1.2
    )
    
    return df

def feature_engineering_pipeline(filepath):
    """
    Main pipeline to execute all steps.
    """
    print("Loading data...")
    df = load_and_preprocess(filepath)
    
    print("Adding time features...")
    df = add_time_features(df)
    
    print("Calculating trends (moving averages, growth)...")
    df = calculate_trends(df)
    
    print("Calculating intensity scores...")
    df = calculate_intensity_score(df)
    
    print("Feature engineering complete.")
    return df

if __name__ == "__main__":
    # Example usage for testing
    input_path = "../data_hackathon.csv"
    try:
        df = feature_engineering_pipeline(input_path)
        print(df.head())
        # Save to processed folder if needed
        # df.to_csv("../data_hackathon_processed.csv", index=False)
    except FileNotFoundError:
        print(f"File not found at {input_path}")
