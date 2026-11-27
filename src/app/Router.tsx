import { createBrowserRouter, Navigate } from 'react-router'
import { ProtectedRoute } from '@/modules/auth/routes/ProtectedRoute'
import { GuestRoute } from '@/modules/auth/routes/GuestRoute'
import {
    LoginPage,
    OtherPage,
    RegisterPage,
    ConfirmAccountPage,
} from '@/modules/auth/pages'

export const router = createBrowserRouter([
    {
        element: <GuestRoute />,
        path: '/auth',
        children: [
            {
                index: true,
                element: <Navigate to="/auth/login" replace />,
            },
            {
                path: 'login',
                element: <LoginPage />,
            },
            {
                path: 'register',
                element: <RegisterPage />,
            },
            {
                path: 'confirm-account',
                element: <ConfirmAccountPage />,
            },
            {
                path: '*',
                element: <Navigate to="/auth/login" replace />,
            },
        ],
    },
    {
        element: <ProtectedRoute />,
        path: '/',
        children: [
            {
                index: true,
                element: <Navigate to="/projects" replace />,
            },
            {
                path: 'projects',
                element: <OtherPage />,
            },
        ],
    },
    {
        path: '*',
        element: <Navigate to="/" replace />,
    },
])
