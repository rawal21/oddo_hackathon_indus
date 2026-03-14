import { createBrowserRouter, Navigate } from 'react-router-dom';
import { lazy, Suspense } from 'react';
import AuthLayout from '../components/layout/AuthLayout';
import DashboardLayout from '../components/layout/DashboardLayout';
import ErrorBoundary from '../components/common/ErrorBoundary';
import ProtectedRoute from '../components/common/ProtectedRoute';

// Lazy load pages
// Auth
const Login = lazy(() => import('../features/auth/Login'));
const Register = lazy(() => import('../features/auth/Register'));
const ForgotPassword = lazy(() => import('../features/auth/ForgotPassword'));

// IMS Pages
const Dashboard = lazy(() => import('../pages/Dashboard'));
const ProductList = lazy(() => import('../features/products/ProductList'));
const ReceiptsPage = lazy(() => import('../pages/ReceiptsPage'));
const DeliveriesPage = lazy(() => import('../pages/DeliveriesPage'));
const TransfersPage = lazy(() => import('../pages/TransfersPage'));
const AdjustmentsPage = lazy(() => import('../pages/AdjustmentsPage'));
const LedgerPage = lazy(() => import('../pages/LedgerPage'));
const SettingsPage = lazy(() => import('../pages/SettingsPage'));
const ProfilePage = lazy(() => import('../pages/ProfilePage'));
const NotFound = lazy(() => import('../pages/NotFound'));

const Loading = () => (
    <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
    </div>
);

export const router = createBrowserRouter([
    {
        path: '/',
        element: <Navigate to="/dashboard/stats" replace />,
    },
    {
        path: '/auth',
        element: (
            <ErrorBoundary>
                <Suspense fallback={<Loading />}>
                    <AuthLayout />
                </Suspense>
            </ErrorBoundary>
        ),
        children: [
            { path: 'login', element: <Login /> },
            { path: 'register', element: <Register /> },
            { path: 'forgot-password', element: <ForgotPassword /> },
            { index: true, element: <Navigate to="login" replace /> },
        ],
    },
    {
        path: '/dashboard',
        element: (
            <ErrorBoundary>
                <Suspense fallback={<Loading />}>
                    <ProtectedRoute>
                        <DashboardLayout />
                    </ProtectedRoute>
                </Suspense>
            </ErrorBoundary>
        ),
        children: [
            { path: 'stats', element: <Dashboard /> },
            { path: 'products', element: <ProductList /> },
            { path: 'operations/receipts', element: <ReceiptsPage /> },
            { path: 'operations/deliveries', element: <DeliveriesPage /> },
            { path: 'operations/transfers', element: <TransfersPage /> },
            { path: 'operations/adjustments', element: <AdjustmentsPage /> },
            { path: 'operations/ledger', element: <LedgerPage /> },
            { path: 'settings', element: <SettingsPage /> },
            { path: 'profile', element: <ProfilePage /> },
            { index: true, element: <Navigate to="stats" replace /> },
        ],
    },
    {
        path: '*',
        element: <NotFound />
    }
]);
