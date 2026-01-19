from fastapi import FastAPI, Query
from fastapi.middleware.cors import CORSMiddleware
import pandas as pd
import json
import os

app = FastAPI(title="UIDAI Analytics API")

# Enable CORS for React frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

DATA_DIR = "analytics_output"
RAW_DATA = "data_hackathon.csv"

def load_csv(filename):
    path = os.path.join(DATA_DIR, filename)
    if os.path.exists(path):
        return pd.read_csv(path).to_dict(orient="records")
    return []

@app.get("/api/overview")
async def get_overview():
    recommendations = []
    if os.path.exists(os.path.join(DATA_DIR, "actionable_recommendations.json")):
        with open(os.path.join(DATA_DIR, "actionable_recommendations.json"), "r") as f:
            recommendations = json.load(f)
    
    return {
        "recommendations": recommendations,
        "enrolment_anomalies": load_csv("enrolment_anomalies.csv"),
        "biometric_anomalies": load_csv("biometric_anomalies.csv"),
        "hotspots": load_csv("high_growth_hotspots.csv")
    }

@app.get("/api/trends")
async def get_trends(state: str = None, district: str = None):
    df = pd.read_csv(RAW_DATA)
    if state:
        df = df[df['state'] == state]
    if district:
        df = df[df['district'] == district]
    
    # Aggregate by date for trends
    trends = df.groupby('date').agg({
        'total_enrolment': 'sum',
        'total_demographic_updates': 'sum',
        'total_biometric_updates': 'sum',
        'age_0_5': 'sum',
        'age_18_greater': 'sum'
    }).reset_index()
    
    return trends.to_dict(orient="records")

@app.get("/api/forecasts")
async def get_forecasts():
    return load_csv("forecasts.csv")

@app.get("/api/regions")
async def get_regions():
    df = pd.read_csv(RAW_DATA)
    # Aggregate by district
    regions = df.groupby(['state', 'district']).agg({
        'total_enrolment': 'sum',
        'total_demographic_updates': 'sum',
        'total_biometric_updates': 'sum',
        'intensity_score': 'mean'
    }).reset_index()
    
    # Rename columns for frontend
    regions.columns = ['state', 'district', 'enrolments', 'demographic_updates', 'biometric_updates', 'intensity_score']
    return regions.to_dict(orient="records")

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8001)
