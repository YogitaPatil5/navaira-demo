// Set to true to show the floating WhatsApp button on every page.
// Before enabling: replace the placeholder number in siteConfig.whatsapp
// below with a real one (country code, no "+", no spaces or dashes —
// e.g. +91 75882 44425 becomes 917588244425). Note that the number in a
// wa.me link is publicly visible in the page source.
export const SHOW_WHATSAPP = false;

export const siteConfig = {
  name: "NavAiEra Technologies",
  legalName: "Navaiera Technologies",
  tagline: "Navigate the AI Era",
  description:
    "Bangalore-based AI school and studio. Project-first courses in Generative AI, Python, and Machine Learning, plus AI consulting, train-the-trainer certification, and corporate upskilling.",
  url: "https://navaiera.com",
  domainLabel: "navaiera.com",
  email: "info@navaiera.com",
  location: "Bengaluru, India",
  whatsapp: "https://wa.me/91XXXXXXXXXX?text=Hi%2C%20I%27d%20like%20to%20know%20more%20about%20NavAiEra%20courses",
} as const;

export const socialLinks = [
  { label: "LinkedIn", href: "#" },
  { label: "YouTube", href: "#" },
  { label: "Instagram", href: "#" },
] as const;
