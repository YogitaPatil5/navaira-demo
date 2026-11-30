export function IntroVideo() {
  return (
    <section className="py-16 md:py-20">
      <div className="container-wrap">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 text-[13px] font-bold uppercase tracking-widest text-ink2 before:h-1 before:w-6 before:rounded-full before:bg-spectrum">
            See NavAiEra
          </span>
          <h2 className="mt-3 font-display text-[clamp(1.75rem,3.6vw,2.6rem)] font-bold leading-tight tracking-tight">
            Your AI journey starts here
          </h2>
        </div>

        <div className="mx-auto mt-8 max-w-4xl overflow-hidden rounded-lg border border-line shadow-lg">
          <video
            controls
            preload="metadata"
            playsInline
            className="aspect-video w-full bg-brand-navy"
          >
            <source src="/videos/navaiera-intro.mp4" type="video/mp4" />
            Your browser doesn&rsquo;t support embedded video. You can{" "}
            <a href="/videos/navaiera-intro.mp4">download the video</a> instead.
          </video>
        </div>
      </div>
    </section>
  );
}
