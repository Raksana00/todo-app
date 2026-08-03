import { useAuth } from '@/context/AuthContext';
import React from 'react'
import { Navigate, useLocation } from 'react-router-dom';

const ProtectedRoute = ({ children }) => {
    const { isAuthenticated, loading } = useAuth();
    const location = useLocation();
    if (loading) {
        return (
            <div className="grid min-h-screen place-items-center bg-gray-50">
                <p className="text-sm text-gray-500">Loading...</p>
            </div>
        );
    }
    if (!isAuthenticated) {
        return <Navigate to="/login" replace state={{from: location}} />

    }
    return children;

};

export default ProtectedRoute;