import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../features/auth/useAuth.js';
import FullPageSpinner from '../components/FullPageSpinner.jsx';
import Button from '../components/Button.jsx';
import ErrorBanner from '../components/ErrorBanner.jsx';

function ConnectionError({ onRetry }) {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-gutter-md px-page-margin">
      <ErrorBanner message="We could not reach the server." />
      <Button onClick={onRetry}>Try again</Button>
    </main>
  );
}

export default function ProtectedRoute() {
  const { user, isLoading, isError, refetch } = useAuth();
  const location = useLocation();

  if (isLoading) return <FullPageSpinner />;
  if (isError) return <ConnectionError onRetry={refetch} />;
  if (!user) return <Navigate to="/login" replace state={{ from: location }} />;

  return <Outlet />;
}
