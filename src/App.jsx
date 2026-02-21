import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Header from './components/Header';
import Dashboard from './pages/Dashboard';
import './index.css';

// MainLayout wraps every page
const MainLayout = ({ children }) => (
  <div className="min-h-screen bg-cream flex flex-col">
    <Header notificationCount={3} />
    <div className="flex-1">
      {children}
    </div>
    <footer className="text-center py-5 text-xs text-brown-300 border-t border-brown-100">
      © {new Date().getFullYear()} FleetDash Pro — Built for Fleet Managers
    </footer>
  </div>
);

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <MainLayout>
              <Dashboard />
            </MainLayout>
          }
        />
        {/* Catch-all → dashboard */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
