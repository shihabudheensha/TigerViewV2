import { Navigate, Outlet } from "react-router-dom";
import { useAppSelector } from "../store/hooks";

export default function PublicRoute() {
    const isAuthenticated = useAppSelector(
        (state) => state.auth.isAuthenticated
    );
    const isInitialized = useAppSelector(
        (state) => state.auth.isInitialized
    );

    if (!isInitialized) {
        return <div>Loading...</div>;
    }

    if (isAuthenticated) {
        return <Navigate to="/users" replace />;
    }

    return <Outlet />;
}