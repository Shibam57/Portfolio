import { navigation } from "@/data/navigation";
export default function MobileMenu({ active, onClose }) {
  return (
    <nav
      id="mobile-menu"
      className="mobile-menu"
      aria-label="Mobile navigation"
    >
      {navigation.map((n) => (
        <a
          key={n.id}
          href={n.href}
          aria-current={active === n.id ? "location" : undefined}
          onClick={onClose}
        >
          {n.label}
        </a>
      ))}
    </nav>
  );
}
