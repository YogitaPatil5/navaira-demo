import { ExternalLink, Clock } from "lucide-react";
import { fetchAllAiNews } from "@/lib/ai-news";

function timeAgo(iso: string | null) {
  if (!iso) return null;
  const diffMs = Date.now() - new Date(iso).getTime();
  const hours = Math.floor(diffMs / (1000 * 60 * 60));
  if (hours < 1) return "just now";
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days < 7) return `${days}d ago`;
  return new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "short" });
}

export async function AiNewsFeed() {
  let items: Awaited<ReturnType<typeof fetchAllAiNews>> = [];
  try {
    items = (await fetchAllAiNews()).slice(0, 9);
  } catch (err) {
    console.error("AiNewsFeed: failed to fetch AI news:", err);
  }

  if (items.length === 0) {
    return (
      <div className="rounded-md border border-dashed border-line bg-bg-soft p-8 text-center">
        <p className="text-sm text-muted">
          Live AI updates couldn&rsquo;t be loaded right now — this section refreshes
          automatically, try again shortly.
        </p>
      </div>
    );
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item) => (
        <a
          key={item.url}
          href={item.url}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex flex-col rounded-md border border-line bg-surface p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:border-brand-blue/35 hover:shadow-md"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-brand-purple">
              {item.source}
            </span>
            {timeAgo(item.publishedAt) && (
              <span className="flex items-center gap-1 text-[11px] text-muted">
                <Clock className="h-3 w-3" />
                {timeAgo(item.publishedAt)}
              </span>
            )}
          </div>
          <h3 className="mt-2 line-clamp-3 font-display text-base font-bold leading-snug">
            {item.title}
          </h3>
          {item.summary && (
            <p className="mt-2 line-clamp-2 flex-1 text-sm text-muted">{item.summary}</p>
          )}
          <span className="mt-3 flex items-center gap-1.5 text-sm font-semibold text-brand-blue">
            Read source
            <ExternalLink className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </span>
        </a>
      ))}
    </div>
  );
}
