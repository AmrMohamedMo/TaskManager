import BrandMark from './BrandMark.jsx';

export default function AuthLayout({ title, subtitle, footer, children }) {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-surface px-page-margin py-gutter-xl">
      <div className="flex w-full max-w-md flex-col items-center gap-gutter-lg">
        <BrandMark />

        <section
          aria-labelledby="auth-title"
          className="flex w-full flex-col gap-gutter-lg rounded-md border border-outline-variant bg-surface-container-lowest p-gutter-xl"
        >
          <header className="flex flex-col gap-gutter-xs">
            <h1 id="auth-title" className="font-headline text-headline-md text-on-surface">
              {title}
            </h1>
            <p className="text-body-md text-on-surface-variant">{subtitle}</p>
          </header>

          {children}

          <footer className="border-t border-outline-variant pt-gutter-md text-center text-body-md text-on-surface-variant">
            {footer}
          </footer>
        </section>
      </div>
    </main>
  );
}
