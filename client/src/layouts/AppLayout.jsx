import { NavLink, Outlet } from 'react-router-dom';
import { useMutation } from '@tanstack/react-query';
import { LogOut } from 'lucide-react';
import { useAuth } from '../features/auth/useAuth.js';
import BrandMark from '../components/BrandMark.jsx';
import Button from '../components/Button.jsx';

const navLinkClass = ({ isActive }) =>
  `rounded px-gutter-sm py-gutter-xs text-label-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
    isActive
      ? 'bg-secondary-container text-on-secondary-container'
      : 'text-on-surface-variant hover:bg-surface-container-low'
  }`;

export default function AppLayout() {
  const { user, logout } = useAuth();
  const signOut = useMutation({ mutationFn: logout });

  return (
    <div className="min-h-screen bg-surface">
      <a
        href="#main"
        className="sr-only rounded bg-primary px-gutter-md py-gutter-sm text-on-primary focus:not-sr-only focus:absolute focus:left-gutter-md focus:top-gutter-md focus:z-50"
      >
        Skip to content
      </a>

      <header className="border-b border-outline-variant bg-surface-container-lowest">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-gutter-md px-page-margin py-gutter-md">
          <div className="flex items-center gap-gutter-lg">
            <BrandMark />
            <nav aria-label="Main">
              <NavLink to="/" end className={navLinkClass}>
                Dashboard
              </NavLink>
            </nav>
          </div>

          <div className="flex items-center gap-gutter-md">
            <span className="hidden text-body-md text-on-surface-variant sm:inline">
              {user.name}
            </span>
            <Button
              variant="secondary"
              loading={signOut.isPending}
              onClick={() => signOut.mutate()}
            >
              <LogOut size={16} aria-hidden="true" />
              Log out
            </Button>
          </div>
        </div>
      </header>

      <main id="main" tabIndex={-1} className="mx-auto max-w-6xl px-page-margin py-gutter-xl">
        <Outlet />
      </main>
    </div>
  );
}
