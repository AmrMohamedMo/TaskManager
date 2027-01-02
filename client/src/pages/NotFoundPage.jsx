import { Link } from 'react-router-dom';
import { ArrowLeft, SearchX } from 'lucide-react';
import { usePageTitle } from '../hooks/usePageTitle.js';

export default function NotFoundPage() {
  usePageTitle('Page not found');

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-gutter-md bg-surface px-page-margin text-center">
      <SearchX size={48} className="text-on-surface-variant" aria-hidden="true" />
      <p className="font-display text-display-lg text-primary">404</p>
      <h1 className="font-headline text-headline-md text-on-surface">Page not found</h1>
      <p className="max-w-md text-body-md text-on-surface-variant">
        The page you are looking for does not exist or may have been moved.
      </p>
      <Link
        to="/"
        className="inline-flex items-center gap-gutter-sm rounded bg-primary px-gutter-md py-gutter-sm text-label-lg text-on-primary hover:bg-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
      >
        <ArrowLeft size={16} aria-hidden="true" />
        Back to dashboard
      </Link>
    </main>
  );
}
