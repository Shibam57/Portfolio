import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { navigation } from "@/data/navigation";
import { useActiveSection } from "@/hooks/useActiveSection";
import MobileMenu from "./MobileMenu";
import ThemeToggle from "@/components/ui/ThemeToggle";
export default function Navbar() {
  const active = useActiveSection();
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    const key = (e) => {
      if (e.key === "Escape") {
        setOpen(false);
        document.getElementById("menu-toggle")?.focus();
      }
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [open]);
  return (
    <header className="navbar">
      <div className="container nav-inner">
        <a href="#home" className="brand" aria-label="Portfolio home">
          Shibam<span>.</span>
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          {navigation.map((n) => (
            <a
              href={n.href}
              key={n.id}
              aria-current={active === n.id ? "location" : undefined}
            >
              {n.label}
            </a>
          ))}
        </nav>
        <div className="nav-actions flex items-center gap-2">
          <ThemeToggle />
          <a className="nav-cta" href="#contact">
            Let's talk <span>↗</span>
          </a>
          <button
            id="menu-toggle"
            className="icon-btn menu-toggle"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      {open && <MobileMenu active={active} onClose={() => setOpen(false)} />}
    </header>
  );
}
