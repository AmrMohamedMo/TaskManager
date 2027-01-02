import { useAuth } from '../features/auth/useAuth.js';
import { usePageTitle } from '../hooks/usePageTitle.js';

export default function DashboardPage() {
  usePageTitle('Dashboard');
  const { user } = useAuth();

  return (
    <div className="flex flex-col gap-gutter-sm">
      <h1 className="font-headline text-headline-lg text-on-surface">Hello, {user.name}</h1>
      <p className="text-body-md text-on-surface-variant">
        You are logged in. Your tasks will show up here soon.
      </p>
    </div>
  );
}
