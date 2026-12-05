export default function SectionHeading({
  eyebrow,
  title,
  highlight,
  description,
}) {
  return (
    <header className="section-heading">
      <p className="section-eyebrow">{eyebrow}</p>
      <h2>
        {title} <span className="gradient-text">{highlight}</span>
      </h2>
      {description && <p className="section-description">{description}</p>}
    </header>
  );
}
