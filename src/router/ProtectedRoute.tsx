import { Navigate } from 'react-router-dom';
import type { ProtectedRouteProps } from '../types/types';

export const ProtectedRoute = ({ children }: ProtectedRouteProps) => {
    const token = localStorage.getItem('authToken');

    if (!token) {
        return <Navigate to="/login" replace />;
    }

    return children;
};
