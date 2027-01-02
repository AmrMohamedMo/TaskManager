import { Loader2 } from 'lucide-react';

const variants = {
  primary: 'bg-primary text-on-primary hover:bg-primary-container',
  secondary:
    'bg-surface-container-lowest border border-outline-variant text-on-surface hover:bg-surface-container-low',
  danger: 'bg-error text-on-error hover:opacity-90',
  ghost: 'text-primary hover:bg-surface-container-low',
};

export default function Button({
  variant = 'primary',
  type = 'button',
  loading = false,
  disabled = false,
  className = '',
  children,
  ...props
}) {
  return (
    <button
      type={type}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={`
        inline-flex
        items-center
        justify-center
        gap-gutter-sm
        rounded
        px-gutter-md
        py-gutter-sm
        text-label-lg
        transition-colors
        duration-state-change
        focus-visible:outline-none
        focus-visible:ring-2
        focus-visible:ring-primary
        focus-visible:ring-offset-2
        disabled:cursor-not-allowed
        disabled:opacity-60
        ${variants[variant]}
        ${className}`}
      {...props}
    >
      {loading && <Loader2 className="animate-spin" size={16} aria-hidden="true" />}
      {children}
    </button>
  );
}
