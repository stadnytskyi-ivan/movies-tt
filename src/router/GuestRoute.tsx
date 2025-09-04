import { Navigate } from "react-router-dom";
import type { GuestRouteProps } from "../types/types";

export function GuestRoute({ children }: GuestRouteProps) {
    const token = localStorage.getItem('authToken');

    if (token) {
        return <Navigate to="/movies" replace />;
    }

    return children;
}
