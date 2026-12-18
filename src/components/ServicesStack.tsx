import { useEffect, useRef } from "react";
import { SERVICES } from "../data/servicesData";
import { ServiceShowcaseCard } from "./ServiceShowcaseCard";

export function ServicesStack({ heading = "h3" }: { heading?: "h2" | "h3" }) {
  const stackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stack = stackRef.current;
    if (!stack) return;

    const cards = Array.from(stack.children);
    const updateFit = () => {
      const inset = Number.parseFloat(getComputedStyle(stack).getPropertyValue("--service-stack-top"));
      const availableHeight = window.innerHeight - inset - 16;
      stack.toggleAttribute("data-cards-fit", cards.every((card) => card.getBoundingClientRect().height <= availableHeight));
    };

    const observer = new ResizeObserver(updateFit);
    cards.forEach((card) => observer.observe(card));
    window.addEventListener("resize", updateFit);
    updateFit();

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", updateFit);
    };
  }, []);

  return (
    <div ref={stackRef} className="services-stack flex flex-col gap-8">
      {SERVICES.map((service) => (
        <div key={service.slug} className="services-stack-card">
          <ServiceShowcaseCard service={service} heading={heading} compact />
        </div>
      ))}
    </div>
  );
}
