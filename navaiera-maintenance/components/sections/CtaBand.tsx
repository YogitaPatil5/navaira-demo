import { Button } from "@/components/ui/Button";

interface CtaBandProps {
  heading: string;
  body: string;
  ctaLabel: string;
  ctaHref: string;
  alt?: boolean;
}

export function CtaBand({ heading, body, ctaLabel, ctaHref, alt = false }: CtaBandProps) {
  return (
    <section className={alt ? "bg-bg-soft py-16 md:py-20" : "py-16 md:py-20"}>
      <div className="container-wrap">
        <div className="relative overflow-hidden rounded-lg bg-brand-navy p-9 text-white shadow-lg md:p-12">
          <div
            aria-hidden
            className="pointer-events-none absolute -bottom-52 -right-24 h-[450px] w-[450px] rounded-full"
            style={{
              background: "radial-gradient(circle, rgba(122,69,209,.7), transparent 68%)",
            }}
          />
          <div className="relative">
            <h2 className="font-display text-2xl font-bold md:text-3xl">{heading}</h2>
            <p className="mt-2 max-w-lg text-white/75">{body}</p>
            <div className="mt-6">
              <Button href={ctaHref} variant="ghost" className="!border-white/25 !bg-white/10 !text-white hover:!bg-white/20">
                {ctaLabel}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
