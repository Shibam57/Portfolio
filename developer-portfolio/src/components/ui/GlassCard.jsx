export default function GlassCard({
  children,
  className = "",
  as: Tag = "div",
  hover = true,
  ...rest
}) {
  return (
    <Tag
      {...rest}
      className={`glass-card ${hover ? "glass-hover" : ""} ${className}`}
    >
      {children}
    </Tag>
  );
}
