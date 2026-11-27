import { Navigate, Outlet, useLocation } from 'react-router';

import { SpinnerFullPage } from '@/components/shared/SpinnerFullPage';
import { useAuth } from '../hooks/useAuth';


export const ProtectedRoute = () => {
    
    const { data: session, isLoading, isError } = useAuth();
    const location = useLocation();

    if (isLoading) return <SpinnerFullPage/>;
    if (isError || !session) {
        return <Navigate to="/auth/login" replace state={{ from: location }} />;
    }
  
    return <Outlet/>
}
