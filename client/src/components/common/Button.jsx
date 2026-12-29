const VARIANT_CLASSES = {
  primary:
    'bg-primary text-background border border-primary hover:opacity-90 active:opacity-95',
  secondary:
    'bg-transparent text-primary border border-primary/80 dark:border-border-strong hover:bg-surface-muted',
  subtle:
    'bg-surface text-primary border border-border hover:border-border-strong hover:bg-surface-muted',
  ghost:
    'bg-transparent text-secondary hover:text-primary hover:bg-surface-muted border border-transparent',
};

const SIZE_CLASSES = {
  sm: 'px-3.5 py-2 text-xs font-medium rounded-lg gap-1.5',
  md: 'px-5 py-2.5 text-sm font-medium rounded-lg gap-2',
  lg: 'px-6 py-3 text-sm font-semibold rounded-lg gap-2',
};

export default function Button({
  as: Component = 'button',
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  ...props
}) {
  const variantStyle = VARIANT_CLASSES[variant] || VARIANT_CLASSES.primary;
  const sizeStyle = SIZE_CLASSES[size] || SIZE_CLASSES.md;

  return (
    <Component
      className={`inline-flex items-center justify-center transition-colors duration-150 select-none ${variantStyle} ${sizeStyle} ${className}`}
      {...props}
    >
      {children}
    </Component>
  );
}
