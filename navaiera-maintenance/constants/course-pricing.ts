// All fees are in INR. GST is calculated at 18% but hidden from display for
// now (SHOW_GST = false) — set it back to true when ready to show it again.
// The logic and numbers stay intact either way, nothing is deleted.
export const SHOW_GST = false;
export const GST_RATE = 0.18;

export interface CoursePriceEntry {
  name: string;
  regular: number;
  earlyBird: number;
  billing?: "one-time" | "monthly";
}

export const coursePricing: Record<string, CoursePriceEntry> = {
  "Generative AI": { name: "Generative AI", regular: 49999, earlyBird: 39999 },
  "Data Science & Generative AI": {
    name: "Data Science & Generative AI",
    regular: 89999,
    earlyBird: 69999,
  },
  // NOTE: no reference figure was given for Machine Learning specifically —
  // this pairs the existing ₹34,999 price as Early Bird with a ₹44,999
  // Regular price, following the same ~₹10,000 gap and ~22% discount pattern
  // as Generative AI. Confirm/adjust if this isn't right.
  "Machine Learning": { name: "Machine Learning", regular: 44999, earlyBird: 34999 },
  // NOTE: no reference figure was given for Python Programming either — this
  // keeps the existing ₹14,999 as Early Bird and suggests ₹18,999 as
  // Regular (~21% discount, matching the pattern of the other courses).
  // Confirm/adjust if you want a different Regular price.
  "Python Programming": { name: "Python Programming", regular: 18999, earlyBird: 14999 },
  "Project-Based Learning": {
    name: "Project-Based Learning",
    regular: 5999,
    earlyBird: 4999,
    billing: "monthly",
  },
};

export function formatINR(n: number) {
  return "₹" + n.toLocaleString("en-IN", { maximumFractionDigits: 0 });
}

export function priceBreakdown(courseName: string) {
  const entry = coursePricing[courseName];
  if (!entry) return null;
  const base = entry.earlyBird; // the price actually charged today
  const gst = SHOW_GST ? Math.round(base * GST_RATE * 100) / 100 : 0;
  const total = SHOW_GST ? Math.round((base + gst) * 100) / 100 : base;
  return {
    base,
    gst,
    total,
    billing: entry.billing ?? "one-time",
    regular: entry.regular,
    earlyBird: entry.earlyBird,
  };
}
