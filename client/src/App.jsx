import { CheckCircle2 } from 'lucide-react';

export default function App() {
  return (
    <main className="min-h-screen flex items-center justify-center px-page-margin py-gutter-xl">
      <section className="w-full max-w-md bg-surface-container-lowest border border-outline-variant rounded-md p-gutter-xl flex flex-col gap-gutter-lg">
        <header className="flex items-center gap-gutter-sm">
          <span className="inline-flex items-center justify-center w-9 h-9 rounded bg-primary text-on-primary">
            <CheckCircle2 aria-hidden="true" size={20} />
          </span>
          <h1 className="font-headline text-headline-md">TaskManager</h1>
        </header>

        <p className="text-body-md text-on-surface-variant">
          Design tokens check. If you can see the indigo button and the badges below, Tailwind is
          wired to the Stitch design.
        </p>

        <label className="flex flex-col gap-gutter-xs">
          <span className="text-label-md">Email</span>
          <input
            type="email"
            placeholder="ahmed@taskmanager.app"
            className="w-full rounded border border-outline bg-surface-container-lowest px-gutter-md py-gutter-sm text-body-md focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
          />
        </label>

        <div className="flex flex-wrap gap-gutter-sm text-label-md">
          <span className="rounded-full px-gutter-sm py-gutter-xs bg-info-container text-on-info-container">
            In progress
          </span>
          <span className="rounded-full px-gutter-sm py-gutter-xs bg-success-container text-on-success-container">
            Done
          </span>
          <span className="rounded-full px-gutter-sm py-gutter-xs bg-warning-container text-on-warning-container">
            Medium
          </span>
          <span className="rounded-full px-gutter-sm py-gutter-xs bg-error-container text-on-error-container">
            Overdue
          </span>
        </div>

        <button
          type="button"
          className="rounded bg-primary px-gutter-md py-gutter-sm text-label-lg text-on-primary hover:bg-primary-container"
        >
          Primary button
        </button>
      </section>
    </main>
  );
}
