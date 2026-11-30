// Everything about the public site that may change without touching page code.

export const siteConfig = {
  name: "TeamVory",
  tagline: "Your team, perfectly organized.",
  description:
    "Spend less time collecting availability, balancing hours, and building schedules. TeamVory helps you organize your team so you can focus on running your business.",

  nav: [
    { href: "/how-it-works", label: "How it works" },
    { href: "/#pricing", label: "Pricing" },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
  ],

  legal: [
    { href: "/privacy", label: "Privacy" },
    { href: "/terms", label: "Terms" },
  ],

  // Shown on the home page. Nothing is charged automatically yet: billing is
  // arranged with each business before the public launch (launch checklist, B5).
  pricing: {
    perEmployee: 1.99,
    minimum: 10,
    trialDays: 14,
  },

  // Public contact details. On hold until the owner has created them
  // (technical plan, section 7). Anything left null is simply not shown.
  contact: {
    email: null as string | null,
    phone: null as string | null,
    social: [] as { label: string; href: string }[],
  },
} as const;
