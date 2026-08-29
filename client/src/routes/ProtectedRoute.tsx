import { useAppSelector } from '../store/hooks';
import { Navigate, Outlet, useLocation } from 'react-router-dom';

export default function ProtectedRoute() {

    const isAuthenticated = useAppSelector(
        (state) => state.auth.isAuthenticated
    );
    const isInitialized = useAppSelector(
        (state) => state.auth.isInitialized
    );

    const location = useLocation();

    if (!isInitialized) {
        return <div>Loading...</div>;
    }

    if (!isAuthenticated) {
        return (
            <Navigate
                to="/login"
                replace
                state={{ from: location }}
            />
        );
    }

    return <Outlet />;
}
