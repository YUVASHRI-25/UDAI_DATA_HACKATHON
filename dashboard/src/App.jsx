import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { DataProvider } from './context/DataContext';
import Layout from './components/layout/Layout';

import Overview from './pages/Overview';
import EnrolmentTrends from './pages/EnrolmentTrends';

import UpdateAnalytics from './pages/UpdateAnalytics';

import RegionalComp from './pages/RegionalComp';

import Anomalies from './pages/Anomalies';
import Predictions from './pages/Predictions';
import Decision from './pages/DecisionSupport';
import Methodology from './pages/Methodology';

function App() {
  return (
    <DataProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Overview />} />
            <Route path="trends" element={<EnrolmentTrends />} />
            <Route path="updates" element={<UpdateAnalytics />} />
            <Route path="regional" element={<RegionalComp />} />
            <Route path="anomalies" element={<Anomalies />} />
            <Route path="predictions" element={<Predictions />} />
            <Route path="decision" element={<Decision />} />
            <Route path="methodology" element={<Methodology />} />
          </Route>
        </Routes>
      </Router>
    </DataProvider>
  );
}

export default App;
