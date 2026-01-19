import sys
import os
import pandas as pd

# Add src to path to allow imports
sys.path.append(os.path.join(os.path.dirname(__file__), 'src'))

from feature_engineering import feature_engineering_pipeline
from prediction_models import run_prediction_pipeline
from anomaly_detection import run_anomaly_pipeline
from recommendations import generate_recommendations, save_recommendations

def main():
    input_file = "data_hackathon.csv"
    output_dir = "analytics_output"
    
    # Create output directory
    if not os.path.exists(output_dir):
        os.makedirs(output_dir)
        
    print("=== Starting Aadhaar Analytics Pipeline ===")
    
    # 1. Feature Engineering
    print("\n[Step 1] Feature Engineering...")
    try:
        df = feature_engineering_pipeline(input_file)
    except FileNotFoundError:
        print(f"Error: {input_file} not found. Please ensure data is in the current directory.")
        return

    # 2. Prediction & Forecasting
    print("\n[Step 2] Prediction & Forecasting...")
    df, hotspots = run_prediction_pipeline(df)
    
    # Save Forecasts
    forecast_cols = [c for c in df.columns if 'forecast' in c]
    forecast_output = df[['date', 'state', 'district'] + forecast_cols]
    forecast_output.to_csv(os.path.join(output_dir, "forecasts.csv"), index=False)
    
    # Save Hotspots
    hotspots.to_csv(os.path.join(output_dir, "high_growth_hotspots.csv"), index=False)
    
    # 3. Anomaly Detection
    print("\n[Step 3] Anomaly Detection...")
    enrolment_anomalies, bio_anomalies, inactive_districts = run_anomaly_pipeline(df)
    
    enrolment_anomalies.to_csv(os.path.join(output_dir, "enrolment_anomalies.csv"), index=False)
    bio_anomalies.to_csv(os.path.join(output_dir, "biometric_anomalies.csv"), index=False)
    inactive_districts.to_csv(os.path.join(output_dir, "inactive_districts.csv"), index=False)
    
    # 4. Recommendations
    print("\n[Step 4] Generating Recommendations...")
    # Combine anomalies for recommendation engine
    all_anomalies = pd.concat([enrolment_anomalies, bio_anomalies])
    
    recommendations_df = generate_recommendations(df, all_anomalies, inactive_districts)
    save_recommendations(recommendations_df, os.path.join(output_dir, "actionable_recommendations.json"))
    
    print("\n=== Pipeline Completed Successfully ===")
    print(f"Outputs saved to: {os.path.abspath(output_dir)}")

if __name__ == "__main__":
    main()
