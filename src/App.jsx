import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import UserPage from './pages/UserPage';
import PrivateRoute from './components/PrivateRoute';
import keycloak, { initKeycloak } from './keycloak';
import './App.css';

function App() {
  const [keycloakInitialized, setKeycloakInitialized] = useState(false);

  useEffect(() => {
    initKeycloak(() => {
      setKeycloakInitialized(true);
    });
    // For simple demo, immediately show app if init callback doesn't run
    // but typically we wait for init
    setKeycloakInitialized(true);
  }, []);

  if (!keycloakInitialized) {
    return (
      <div className="loading-container">
        <div className="loader"></div>
        <p>Initializing Secure Session...</p>
      </div>
    );
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route
          path="/dashboard"
          element={
            <PrivateRoute>
              <UserPage />
            </PrivateRoute>
          }
        />
        <Route path="/" element={<Navigate to="/dashboard" />} />
        <Route path="*" element={<Navigate to="/login" />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
