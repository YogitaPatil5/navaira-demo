import Parser from "rss-parser";
import { logger } from "@/lib/logger";

export interface NewsItem {
  title: string;
  url: string;
  source: string;
  summary: string | null;
  publishedAt: string | null; // ISO string, or null if unknown
}

const rssParser = new Parser({ timeout: 10_000 });

// Free RSS/Atom feeds — no API key required. Each is fetched independently
// and wrapped in try/catch, so one broken or renamed feed doesn't take the
// others down with it.
const RSS_SOURCES: { name: string; url: string }[] = [
  { name: "Hugging Face Blog", url: "https://huggingface.co/blog/feed.xml" },
  { name: "Google DeepMind", url: "https://deepmind.google/blog/rss.xml" },
  { name: "OpenAI Blog", url: "https://openai.com/blog/rss.xml" },
];

async function fetchRssSource(name: string, url: string): Promise<NewsItem[]> {
  try {
    const feed = await rssParser.parseURL(url);
    return (feed.items || []).slice(0, 8).map((item) => ({
      title: item.title?.trim() || "Untitled",
      url: item.link || "",
      source: name,
      summary: (item.contentSnippet || item.content || "").slice(0, 280).trim() || null,
      publishedAt: item.isoDate || item.pubDate || null,
    })).filter((item) => item.url);
  } catch (err) {
    logger.warn("app", "ai_news_source_failed", {
      source: name,
      message: err instanceof Error ? err.message : String(err),
    });
    return [];
  }
}

// arXiv's official API — free, no key. Atom feed format, parsed the same
// way as the RSS/blog feeds above.
async function fetchArxiv(): Promise<NewsItem[]> {
  const url =
    "https://export.arxiv.org/api/query?search_query=cat:cs.AI+OR+cat:cs.LG+OR+cat:cs.CL&sortBy=submittedDate&sortOrder=descending&max_results=10";
  try {
    const feed = await rssParser.parseURL(url);
    return (feed.items || []).map((item) => ({
      title: item.title?.replace(/\s+/g, " ").trim() || "Untitled",
      url: item.link || "",
      source: "arXiv",
      summary: (item.contentSnippet || item.content || "").slice(0, 280).trim() || null,
      publishedAt: item.isoDate || item.pubDate || null,
    })).filter((item) => item.url);
  } catch (err) {
    logger.warn("app", "ai_news_source_failed", {
      source: "arXiv",
      message: err instanceof Error ? err.message : String(err),
    });
    return [];
  }
}

// Hacker News via the free Algolia search API — no key required.
async function fetchHackerNews(): Promise<NewsItem[]> {
  const query = encodeURIComponent("AI OR \"machine learning\" OR LLM OR \"large language model\"");
  const url = `https://hn.algolia.com/api/v1/search_by_date?tags=story&query=${query}&hitsPerPage=15`;
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`HN API returned ${res.status}`);
    const data = await res.json();
    interface HNHit {
      title: string | null;
      url: string | null;
      objectID: string;
      created_at: string | null;
    }
    return ((data.hits || []) as HNHit[])
      .filter((hit) => hit.url && hit.title)
      .map((hit) => ({
        title: hit.title as string,
        url: hit.url as string,
        source: "Hacker News",
        summary: null,
        publishedAt: hit.created_at,
      }));
  } catch (err) {
    logger.warn("app", "ai_news_source_failed", {
      source: "Hacker News",
      message: err instanceof Error ? err.message : String(err),
    });
    return [];
  }
}

export async function fetchAllAiNews(): Promise<NewsItem[]> {
  const rssResults = await Promise.all(
    RSS_SOURCES.map((s) => fetchRssSource(s.name, s.url))
  );
  const [arxivResults, hnResults] = await Promise.all([fetchArxiv(), fetchHackerNews()]);

  const all = [...rssResults.flat(), ...arxivResults, ...hnResults];

  // De-dupe by URL, keep the most recent ~30 by published date.
  const seen = new Set<string>();
  const deduped = all.filter((item) => {
    if (seen.has(item.url)) return false;
    seen.add(item.url);
    return true;
  });

  deduped.sort((a, b) => {
    const da = a.publishedAt ? new Date(a.publishedAt).getTime() : 0;
    const db_ = b.publishedAt ? new Date(b.publishedAt).getTime() : 0;
    return db_ - da;
  });

  return deduped.slice(0, 30);
}
