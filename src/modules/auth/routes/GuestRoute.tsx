import { Outlet, Navigate } from "react-router";

import { useAuth } from "../hooks/useAuth";
import { SpinnerFullPage } from "@/components/shared/SpinnerFullPage";

export const GuestRoute = () => {
    const { data: session, isLoading } = useAuth();
    if(isLoading) return <SpinnerFullPage/>
    
    return session ? <Navigate to="/" replace /> : <Outlet/>
}
