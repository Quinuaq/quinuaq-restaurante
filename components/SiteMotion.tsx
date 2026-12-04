"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";

export function SiteMotion() {
  const pathname = usePathname();
  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (preference.matches) return;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const element = entry.target as HTMLElement;
        element.classList.add("is-revealed");
        observer.unobserve(element);
      });
    }, { threshold: 0.12 });
    document.querySelectorAll("[data-reveal]").forEach((element) => observer.observe(element));
    const reduce = () => { if (preference.matches) { observer.disconnect(); } };
    preference.addEventListener("change", reduce);
    return () => { observer.disconnect(); preference.removeEventListener("change", reduce); };
  }, [pathname]);
  return null;
}
