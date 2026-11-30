export default function MaintenancePage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-slate-950 px-6 text-center text-white">
      <div className="mb-8 rounded-2xl border border-white/10 bg-white/5 px-6 py-3 text-sm font-semibold tracking-[0.2em] text-cyan-300">
        NAVAIERA TECHNOLOGIES
      </div>
      <h1 className="mb-5 text-4xl font-bold tracking-tight md:text-6xl">
        We&apos;ll be back soon
      </h1>
      <p className="max-w-xl text-base leading-7 text-slate-300 md:text-lg">
        Our website is temporarily undergoing maintenance while we make some
        improvements. Thank you for your patience. Please check back soon.
      </p>
    </main>
  );
}
