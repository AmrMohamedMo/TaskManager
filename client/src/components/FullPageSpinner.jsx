import { Loader2 } from 'lucide-react';

export default function FullPageSpinner() {
  return (
    <div role="status" className="flex min-h-screen items-center justify-center">
      <Loader2 className="animate-spin text-primary" size={32} aria-hidden="true" />
      <span className="sr-only">Loading</span>
    </div>
  );
}
