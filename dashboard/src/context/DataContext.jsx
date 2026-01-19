import React, { createContext, useState, useEffect, useContext } from 'react';
import { loadCSV, loadJSON } from '../services/dataLoader';

const DataContext = createContext();

export const DataProvider = ({ children }) => {
    const [data, setData] = useState({
        enrolmentAnomalies: [],
        biometricAnomalies: [],
        forecasts: [],
        hotspots: [],
        inactiveDistricts: [],
        recommendations: [],
        loading: true,
    });

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [
                    enrolmentAnomalies,
                    biometricAnomalies,
                    forecasts,
                    hotspots,
                    inactiveDistricts,
                    recommendations,
                    rawData
                ] = await Promise.all([
                    loadCSV('/data/enrolment_anomalies.csv'),
                    loadCSV('/data/biometric_anomalies.csv'),
                    loadCSV('/data/forecasts.csv'),
                    loadCSV('/data/high_growth_hotspots.csv'),
                    loadCSV('/data/inactive_districts.csv'),
                    loadJSON('/data/actionable_recommendations.json'),
                    loadCSV('/data/data_hackathon.csv')
                ]);

                setData({
                    enrolmentAnomalies,
                    biometricAnomalies,
                    forecasts,
                    hotspots,
                    inactiveDistricts,
                    recommendations,
                    rawData,
                    loading: false
                });
            } catch (error) {
                console.error("Failed to load dashboard data", error);
                setData(prev => ({ ...prev, loading: false }));
            }
        };

        fetchData();
    }, []);

    return (
        <DataContext.Provider value={data}>
            {children}
        </DataContext.Provider>
    );
};

export const useData = () => useContext(DataContext);
