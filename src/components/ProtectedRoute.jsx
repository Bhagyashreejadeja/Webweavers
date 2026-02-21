import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const ProtectedRoute = ({ children, allowedRoles }) => {
    const { user, loading } = useAuth();
    const location = useLocation();

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-cream">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-brown-900"></div>
            </div>
        );
    }

    if (!user) {
        // Redirect to login if not authenticated
        return <Navigate to="/" state={{ from: location }} replace />;
    }

    if (allowedRoles && !allowedRoles.includes(user.role)) {
        // Redirect to their default dashboard if role not allowed
        const dashboardMap = {
            FLEET_MANAGER: '/admin/dashboard',
            LOGISTICS_HEAD: '/trips',
            OPERATIONS_LEAD: '/vehicles',
            SAFETY_OFFICER: '/drivers',
            FINANCIAL_ANALYST: '/reports',
        };

        const defaultPath = dashboardMap[user.role] || '/';
        return <Navigate to={defaultPath} replace />;
    }

    return children;
};

export default ProtectedRoute;
