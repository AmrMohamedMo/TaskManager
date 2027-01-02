import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../features/auth/useAuth.js';
import FullPageSpinner from '../components/FullPageSpinner.jsx';

// Login and register are for logged-out visitors only. After a successful login this
// redirects to the page the visitor originally asked for, or to the dashboard.
export default function GuestRoute() {
  const { user, isLoading } = useAuth();
  const location = useLocation();

  if (isLoading) return <FullPageSpinner />;
  if (user) return <Navigate to={location.state?.from?.pathname ?? '/'} replace />;

  return <Outlet />;
}
