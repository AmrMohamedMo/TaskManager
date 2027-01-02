import { AlertCircle } from 'lucide-react';

export default function ErrorBanner({ message }) {
  return (
    <div
      role="alert"
      className="flex items-center gap-gutter-sm rounded bg-error-container px-gutter-md py-gutter-sm text-on-error-container"
    >
      <AlertCircle size={18} aria-hidden="true" className="shrink-0" />
      <span className="text-body-sm">{message}</span>
    </div>
  );
}
