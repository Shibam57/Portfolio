import { useEffect, useState } from "react";
import { navigation } from "@/data/navigation";
export function useActiveSection() {
  const [id, setId] = useState("home");
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setId(e.target.id);
      },
      { rootMargin: "-20% 0px -55% 0px" },
    );
    navigation.forEach((n) => {
      const el = document.getElementById(n.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);
  return id;
}
