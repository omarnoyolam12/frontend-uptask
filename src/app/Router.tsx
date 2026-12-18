import { createBrowserRouter, Navigate } from 'react-router'
import { ProtectedRoute } from '@/modules/auth/routes/ProtectedRoute'
import { GuestRoute } from '@/modules/auth/routes/GuestRoute'
import {
    LoginPage,
    RegisterPage,
    ConfirmAccountPage,
    SuccessConfirmPage,
    ForgotPasswordPage,
    ResetPasswordPage,
} from '@/modules/auth/pages'
import { DashboardLayout } from '@/modules/projects/layouts/DashboardLayout'
import { DashboardPage } from '@/modules/projects/pages/DashboardPage'
import { ProjectBoardPage, TaskDetailPage } from '@/modules/task/pages'
import { ProfilePage } from '@/modules/user/page/ProfilePage'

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
                path: 'success-confirm',
                element: <SuccessConfirmPage />,
            },
            {
                path: 'forgot-password',
                element: <ForgotPasswordPage />,
            },
            {
                path: 'reset-password',
                element: <ResetPasswordPage />,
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
                element: <DashboardLayout />,
                children: [
                    {
                        index: true,
                        element: <Navigate to="/dashboard" replace />,
                    },
                    {
                        path: 'dashboard',
                        element: <DashboardPage />,
                    },
                    {
                        path: 'projects/:projectId',
                        element: <ProjectBoardPage />,
                    },
                    {
                        path: 'projects/:projectId/tasks/:taskId',
                        element: <TaskDetailPage />,
                    },
                    {
                        path: 'profile',
                        element: <ProfilePage />,
                    },
                ],
            },
        ],
    },
    {
        path: '*',
        element: <Navigate to="/" replace />,
    },
])
