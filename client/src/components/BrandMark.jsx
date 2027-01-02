import { CheckCircle2 } from 'lucide-react';

export default function BrandMark() {
  return (
    <span className="inline-flex items-center gap-gutter-sm">
      <span className="inline-flex h-9 w-9 items-center justify-center rounded bg-primary text-on-primary">
        <CheckCircle2 size={20} aria-hidden="true" />
      </span>
      <span className="font-headline text-headline-md text-on-surface">TaskManager</span>
    </span>
  );
}
