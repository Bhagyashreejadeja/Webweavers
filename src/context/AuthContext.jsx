import React, { createContext, useContext, useState, useEffect } from 'react';
import api from '../services/api';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const storedUser = localStorage.getItem('user');
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
        setLoading(false);
    }, []);

    const login = async (email, password) => {
        try {
            const response = await api.post('/auth/login', { email, password });
            const { user, accessToken, refreshToken } = response.data;

            localStorage.setItem('accessToken', accessToken);
            localStorage.setItem('refreshToken', refreshToken);
            localStorage.setItem('user', JSON.stringify(user));

            setUser(user);
            return { success: true, role: user.role };
        } catch (error) {
            console.error('Login error:', error);
            return {
                success: false,
                error: error.response?.data?.error || 'Login failed'
            };
        }
    };

    const logout = () => {
        localStorage.removeItem('accessToken');
        localStorage.removeItem('refreshToken');
        localStorage.removeItem('user');
        setUser(null);
        window.location.href = '/login';
    };

    const switchUser = async (role) => {
        // For demo purposes, we can have a pre-defined email for each role
        const roleEmails = {
            FLEET_MANAGER: 'fleet@example.com',
            LOGISTICS_HEAD: 'logistics@example.com',
            OPERATIONS_LEAD: 'operations@example.com',
            SAFETY_OFFICER: 'safety@example.com',
            FINANCIAL_ANALYST: 'finance@example.com',
        };

        const email = roleEmails[role];
        if (email) {
            return await login(email, 'password123');
        }
    };

    return (
        <AuthContext.Provider value={{ user, login, logout, switchUser, loading }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};
