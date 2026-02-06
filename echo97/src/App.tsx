import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { PatientLanding } from './components/patient/PatientLanding';
import { CaregiverLogin } from './components/caregiver/CaregiverLogin';
import { CaregiverDashboard } from './components/caregiver/CaregiverDashboard';
import { TaskManager } from './components/caregiver/TaskManager';
import { StatsView } from './components/caregiver/StatsView';
import { LocationView } from './components/caregiver/LocationView';
import { SettingsView } from './components/caregiver/SettingsView';
import { FamilyManager } from './components/caregiver/FamilyManager';

function App() {
  const [caregiverAuthenticated, setCaregiverAuthenticated] = useState(false);

  return (
    <BrowserRouter>
      <Routes>
        {/* Patient route */}
        <Route path="/" element={<PatientLanding />} />

        {/* Caregiver routes */}
        <Route
          path="/caregiver/login"
          element={
            caregiverAuthenticated ? (
              <Navigate to="/caregiver/tasks" />
            ) : (
              <CaregiverLogin onLogin={() => setCaregiverAuthenticated(true)} />
            )
          }
        />

        <Route
          path="/caregiver"
          element={
            caregiverAuthenticated ? (
              <CaregiverDashboard />
            ) : (
              <Navigate to="/caregiver/login" />
            )
          }
        >
          <Route index element={<Navigate to="/caregiver/tasks" />} />
          <Route path="tasks" element={<TaskManager />} />
          <Route path="stats" element={<StatsView />} />
          <Route path="location" element={<LocationView />} />
          <Route path="family" element={<FamilyManager />} />
          <Route path="settings" element={<SettingsView />} />
        </Route>

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;