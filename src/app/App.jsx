import { Navigate, Outlet, Route, Routes } from 'react-router-dom'
import { getToken } from '../api/client.js'
import AdminRoutes from '../features/admin/routes.jsx'
import CheckEmailPage from '../features/auth/pages/CheckEmailPage.jsx'
import ForgotPasswordPage from '../features/auth/pages/ForgotPasswordPage.jsx'
import LoginPage from '../features/auth/pages/LoginPage.jsx'
import RegisterPage from '../features/auth/pages/RegisterPage.jsx'
import ResetPasswordPage from '../features/auth/pages/ResetPasswordPage.jsx'
import TermsPage from '../features/auth/pages/TermsPage.jsx'
import VerifyEmailPage from '../features/auth/pages/VerifyEmailPage.jsx'
import DashboardPage from '../features/dashboard/pages/DashboardPage.jsx'
import AuthLayout from '../layouts/AuthLayout.jsx'

function GuestOnly() {
    return getToken() ? <Navigate to="/dashboard" replace /> : <Outlet />
}

function RequireAuth() {
    return getToken() ? <Outlet /> : <Navigate to="/login" replace />
}

export default function App() {
    return (
        <Routes>
            <Route element={<AuthLayout />}>
                <Route element={<GuestOnly />}>
                    <Route path="/login" element={<LoginPage />} />
                    <Route path="/register" element={<RegisterPage />} />
                    <Route path="/verify-email" element={<VerifyEmailPage />} />
                    <Route path="/forgot-password" element={<ForgotPasswordPage />} />
                    <Route path="/check-email" element={<CheckEmailPage />} />
                    <Route path="/reset-password" element={<ResetPasswordPage />} />
                </Route>
                <Route path="/terms" element={<TermsPage />} />
            </Route>

            <Route element={<RequireAuth />}>
                <Route path="/dashboard" element={<DashboardPage />} />
                <Route path="/admin/*" element={<AdminRoutes />} />
            </Route>

            <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
    )
}