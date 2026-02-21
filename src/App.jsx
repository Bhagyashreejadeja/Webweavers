import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import Landing from './pages/Landing';
import Dashboard from './pages/Dashboard';
import VehicleRegistry from './pages/VehicleRegistry';
import DriverRegistry from './pages/DriverRegistry';
import TripDispatcher from './pages/TripDispatcher';
import MaintenanceRegistry from './pages/MaintenanceRegistry';
import Reports from './pages/Reports';
import Login from './pages/Login';
import TacticalHud from './pages/TacticalHud';
import CommandCenter from './pages/CommandCenter';
import './index.css';

import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import DemoSwitcher from './components/DemoSwitcher';

// MainLayout wraps every page
const MainLayout = ({ children }) => (
  <div className="min-h-screen bg-cream flex">
    <Sidebar />
    <div className="flex-1 ml-64 flex flex-col relative">
      <Header notificationCount={3} />
      <div className="flex-1 overflow-y-auto pt-4">
        {children}
      </div>


      <footer className="text-center py-8 text-xs text-brown-300 border-t border-brown-100 mt-auto bg-white/50">
        © {new Date().getFullYear()} FleetDash Pro — Asset management & Trip Dispatcher
      </footer>
    </div>
    <DemoSwitcher />
  </div>
);


function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<Login />} />

          <Route
            path="/tactical-hud"
            element={<TacticalHud />}
          />

          <Route
            path="/admin/command-center"
            element={
              <MainLayout>
                <CommandCenter />
              </MainLayout>
            }
          />

          <Route
            path="/admin/dashboard"
            element={
              <MainLayout>
                <Dashboard />
              </MainLayout>
            }
          />

          <Route
            path="/vehicles"
            element={
              <MainLayout>
                <VehicleRegistry />
              </MainLayout>
            }
          />

          <Route
            path="/drivers"
            element={
              <MainLayout>
                <DriverRegistry />
              </MainLayout>
            }
          />

          <Route
            path="/trips"
            element={
              <MainLayout>
                <TripDispatcher />
              </MainLayout>
            }
          />

          <Route
            path="/maintenance"
            element={
              <MainLayout>
                <MaintenanceRegistry />
              </MainLayout>
            }
          />

          <Route
            path="/reports"
            element={
              <MainLayout>
                <Reports />
              </MainLayout>
            }
          />

          {/* Catch-all → dashboard */}
          <Route path="*" element={<Navigate to="/admin/dashboard" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}


export default App;
