interface Testimonial {
  id: string;
  practice: string;
  illustration: string;
  quote?: string;
  person?: {
    name: string;
    role: string;
    company: string;
    portrait?: string;
  };
  caseStudyPath?: string;
}

// Add approved quotations, client attribution, and portrait permission before publishing them.
export const TESTIMONIALS: Testimonial[] = [
  { id: "enterprise", practice: "Enterprise applications", illustration: "/assets/illustrations/quantira-strategy.svg" },
  { id: "software", practice: "Software delivery", illustration: "/assets/illustrations/quantira-engineering.svg" },
  { id: "support", practice: "Managed support", illustration: "/assets/illustrations/quantira-collaboration.svg" },
];
