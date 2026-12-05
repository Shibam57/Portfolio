export default function SkillFilter({
  categories,
  active,
  onChange,
  label = "Filter skills",
}) {
  return (
    <div
      className="filter-group flex flex-wrap items-center gap-2"
      role="group"
      aria-label={label}
    >
      {categories.map((c) => (
        <button
          type="button"
          className="filter-btn transition-colors duration-300"
          key={c}
          aria-pressed={active === c}
          onClick={() => onChange(c)}
        >
          {c}
        </button>
      ))}
    </div>
  );
}
