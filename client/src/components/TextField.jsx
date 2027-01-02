import { forwardRef, useId } from 'react';

const TextField = forwardRef(function TextField(
  { label, error, hint, adornment, inputClassName = '', ...props },
  ref
) {
  const id = useId();
  const hintId = `${id}-hint`;
  const errorId = `${id}-error`;
  const describedBy = [hint && hintId, error && errorId].filter(Boolean).join(' ') || undefined;

  const border = error
    ? 'border-error focus:border-error focus:ring-error'
    : 'border-outline focus:border-primary focus:ring-primary';

  return (
    <div className="flex w-full flex-col gap-gutter-xs">
      <label htmlFor={id} className="text-label-md text-on-surface">
        {label}
      </label>

      <div className="relative flex items-center">
        <input
          id={id}
          ref={ref}
          aria-invalid={error ? 'true' : undefined}
          aria-describedby={describedBy}
          className={`w-full rounded border bg-surface-container-lowest px-gutter-md py-gutter-sm text-body-md text-on-surface placeholder:text-outline focus:outline-none focus:ring-1 ${border} ${inputClassName}`}
          {...props}
        />
        {adornment}
      </div>

      {hint && (
        <p id={hintId} className="text-body-sm text-on-surface-variant">
          {hint}
        </p>
      )}
      {error && (
        <p id={errorId} className="text-body-sm text-error">
          {error}
        </p>
      )}
    </div>
  );
});

export default TextField;
