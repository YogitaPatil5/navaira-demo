import { formatINR, priceBreakdown, SHOW_GST, GST_RATE } from "@/constants/course-pricing";

interface PricingTableProps {
  number: string;
  numberColorClass: string;
  courseName: string;
  seatRange?: string;
}

export function PricingTable({
  number,
  numberColorClass,
  courseName,
  seatRange = "6–15 learners",
}: PricingTableProps) {
  const pricing = priceBreakdown(courseName);
  if (!pricing) return null;

  const suffix = pricing.billing === "monthly" ? "/mo" : "";

  return (
    <div>
      <div className="flex items-center gap-3">
        <span
          className={`grid h-9 w-9 flex-none place-items-center rounded-md text-sm font-extrabold text-white ${numberColorClass}`}
        >
          {number}
        </span>
        <h3 className="font-display text-xl font-bold">{courseName}</h3>
      </div>

      <div className="mt-4 overflow-hidden rounded-lg border border-line">
        <div className="grid grid-cols-3 bg-brand-navy px-5 py-3 text-sm font-bold text-white">
          <span>Format</span>
          <span className="text-center">Regular</span>
          <span className="text-center">Early Bird</span>
        </div>
        <div className="grid grid-cols-3 items-center bg-surface px-5 py-4">
          <div>
            <span className="inline-block rounded-full bg-brand-green/15 px-2.5 py-0.5 text-[11px] font-bold text-brand-green">
              BEST VALUE
            </span>
            <p className="mt-1.5 font-bold">Live Batch</p>
            <p className="text-xs text-muted">{seatRange}</p>
          </div>
          <p className="text-center font-bold text-ink2 line-through decoration-muted/60">
            {formatINR(pricing.regular)}
            {suffix}
          </p>
          <p className="text-center text-lg font-extrabold text-brand-green">
            {formatINR(pricing.earlyBird)}
            {suffix}
          </p>
        </div>
      </div>

      {SHOW_GST ? (
        <p className="mt-2 text-xs text-muted">
          + {GST_RATE * 100}% GST — total payable {formatINR(pricing.total)}
          {suffix}
        </p>
      ) : (
        <p className="mt-2 text-xs text-muted">Taxes as applicable.</p>
      )}
    </div>
  );
}
