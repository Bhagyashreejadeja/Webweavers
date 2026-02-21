import { useState, useEffect } from 'react';
import Dashboard from './pages/Dashboard';
import VehicleRegistry from './pages/VehicleRegistry';
import TripDispatcher from './pages/TripDispatcher';
import MaintenanceLogs from './pages/MaintenanceLogs';
import ExpenseLogging from './pages/ExpenseLogging';
import DriverProfiles from './pages/DriverProfiles';
import OperationalAnalytics from './pages/OperationalAnalytics';
import AuthPage from './pages/AuthPage';
import { LayoutDashboard, Truck, Send, Wrench, Wallet, Users, PieChart, LogOut, User } from 'lucide-react';

export default function App() {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [activePage, setActivePage] = useState('dashboard');

  // Check for existing session
  useEffect(() => {
    const savedUser = localStorage.getItem('fleet_user');
    const savedToken = localStorage.getItem('fleet_token');
    if (savedUser && savedToken) {
      setUser(JSON.parse(savedUser));
      setToken(savedToken);
    }
  }, []);

  const handleLogin = (userData, userToken) => {
    setUser(userData);
    setToken(userToken);
    localStorage.setItem('fleet_user', JSON.stringify(userData));
    localStorage.setItem('fleet_token', userToken);
  };

  const handleLogout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('fleet_user');
    localStorage.removeItem('fleet_token');
  };

  if (!user) {
    return <AuthPage onLogin={handleLogin} />;
  }

  // RBAC Configuration
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, roles: ['Manager', 'Dispatcher', 'Safety Officer', 'Financial Analyst'] },
    { id: 'registry', label: 'Registry', icon: Truck, roles: ['Manager', 'Dispatcher'] },
    { id: 'dispatcher', label: 'Dispatcher', icon: Send, roles: ['Manager', 'Dispatcher'] },
    { id: 'maintenance', label: 'Maintenance', icon: Wrench, roles: ['Manager', 'Safety Officer'] },
    { id: 'expenses', label: 'Expenses', icon: Wallet, roles: ['Manager', 'Financial Analyst'] },
    { id: 'drivers', label: 'Drivers', icon: Users, roles: ['Manager', 'Safety Officer'] },
    { id: 'analytics', label: 'Analytics', icon: PieChart, roles: ['Manager', 'Financial Analyst'] },
  ];

  const allowedItems = menuItems.filter(item => item.roles.includes(user.role));

  return (
    <div className="antialiased flex min-h-screen bg-surface">
      {/* Sidebar Navigation */}
      <nav className="w-20 md:w-64 bg-white border-r border-gray-100 flex flex-col py-8 px-4 gap-8">
        <div className="flex items-center gap-3 px-2 mb-4">
          <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white shadow-lg shadow-primary/20 shrink-0">
            <Truck className="w-6 h-6" />
          </div>
          <span className="hidden md:block font-bold text-xl text-gray-900">FleetFlow</span>
        </div>

        <div className="flex flex-col gap-2 flex-1">
          {allowedItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActivePage(item.id)}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                activePage === item.id 
                ? 'bg-primary text-white shadow-lg shadow-primary/20' 
                : 'text-gray-500 hover:bg-gray-50'
              }`}
            >
              <item.icon className="w-5 h-5" />
              <span className="hidden md:block font-semibold">{item.label}</span>
            </button>
          ))}
        </div>

        {/* User Profile & Logout */}
        <div className="pt-8 border-t border-gray-100 space-y-4">
          <div className="flex items-center gap-3 px-2">
            <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary shrink-0">
              <User className="w-5 h-5" />
            </div>
            <div className="hidden md:block overflow-hidden">
              <p className="text-sm font-bold text-gray-900 truncate">{user.name}</p>
              <p className="text-[10px] font-bold text-primary uppercase tracking-wider">{user.role}</p>
            </div>
          </div>
          
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-rose-500 hover:bg-rose-50 transition-all"
          >
            <LogOut className="w-5 h-5" />
            <span className="hidden md:block font-semibold">Logout</span>
          </button>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-1 overflow-auto">
        {activePage === 'dashboard' && <Dashboard />}
        {activePage === 'registry' && <VehicleRegistry />}
        {activePage === 'dispatcher' && <TripDispatcher />}
        {activePage === 'maintenance' && <MaintenanceLogs />}
        {activePage === 'expenses' && <ExpenseLogging />}
        {activePage === 'drivers' && <DriverProfiles />}
        {activePage === 'analytics' && <OperationalAnalytics />}
      </main>
    </div>
  );
}
