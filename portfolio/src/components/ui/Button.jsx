export default function Button({
  children,
  href,
  variant = "primary",
  size = "md",
  className = "",
  fullWidth = false,
  disabled = false,
  type = "button",
  target,
  ...rest
}) {
  const cls = `btn btn-${variant} btn-${size} ${fullWidth ? "btn-full-width" : ""} ${className}`;
  return href ? (
    <a
      {...rest}
      className={cls}
      href={disabled ? undefined : href}
      aria-disabled={disabled || undefined}
      target={target}
      rel={target === "_blank" ? "noopener noreferrer" : undefined}
    >
      {children}
    </a>
  ) : (
    <button {...rest} type={type} className={cls} disabled={disabled}>
      {children}
    </button>
  );
}
