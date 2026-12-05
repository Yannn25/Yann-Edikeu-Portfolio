import { NextResponse } from "next/server";
import { unstable_cache } from "next/cache";
import { projects } from "@/data/projects";

const TIMEOUT = 5500;
const MAX_BYTES = 900_000;

function decodeEntities(value: string) {
  return value
    .replace(/&amp;/gi, "&")
    .replace(/&quot;/gi, '"')
    .replace(/&#0?39;/g, "'")
    .replace(/&apos;/gi, "'")
    .replace(/&nbsp;/gi, " ")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">");
}

function meta(html: string, key: string) {
  const escaped = key.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const patterns = [
    new RegExp(
      `<meta[^>]+(?:property|name)=["']${escaped}["'][^>]*content=["']([^"']*)["']`,
      "i",
    ),
    new RegExp(
      `<meta[^>]+content=["']([^"']*)["'][^>]*(?:property|name)=["']${escaped}["']`,
      "i",
    ),
  ];
  for (const pattern of patterns) {
    const match = html.match(pattern);
    if (match?.[1]) return decodeEntities(match[1].trim());
  }
  return "";
}

async function readPreview(slug: string) {
  const project = projects.find((item) => item.slug === slug);
  const fallbackDomain = project?.liveUrl
    ? new URL(project.liveUrl).hostname.replace(/^www\./, "")
    : "";

  if (!project?.liveUrl) {
    return { ok: false, domain: fallbackDomain };
  }

  try {
    const response = await fetch(project.liveUrl, {
      redirect: "follow",
      cache: "no-store",
      signal: AbortSignal.timeout(TIMEOUT),
      headers: {
        "user-agent":
          "Mozilla/5.0 (compatible; YannEdikeuPortfolio/1.0; +https://yannedikeu.com)",
        accept: "text/html,application/xhtml+xml",
      },
    });

    if (!response.ok) {
      return { ok: false, domain: fallbackDomain };
    }

    const contentType = response.headers.get("content-type") ?? "";
    if (!contentType.includes("html")) {
      return { ok: false, domain: fallbackDomain };
    }

    const buffer = await response.arrayBuffer();
    const bytes = new Uint8Array(buffer.slice(0, MAX_BYTES));
    const head = new TextDecoder("latin1").decode(bytes.slice(0, 2048));
    const charset =
      head.match(/charset=["']?([a-z0-9-]+)/i)?.[1] ??
      contentType.match(/charset=([a-z0-9-]+)/i)?.[1] ??
      "utf-8";

    let html = "";
    try {
      html = new TextDecoder(charset).decode(bytes);
    } catch {
      html = new TextDecoder("utf-8").decode(bytes);
    }

    const finalUrl = new URL(response.url || project.liveUrl);
    const absolute = (value: string) => {
      if (!value) return "";
      try {
        return new URL(value, finalUrl).toString();
      } catch {
        return "";
      }
    };

    const title =
      meta(html, "og:title") ||
      meta(html, "twitter:title") ||
      decodeEntities(html.match(/<title[^>]*>([^<]*)<\/title>/i)?.[1]?.trim() ?? "");
    const description =
      meta(html, "og:description") ||
      meta(html, "twitter:description") ||
      meta(html, "description");
    const image =
      meta(html, "og:image") ||
      meta(html, "og:image:secure_url") ||
      meta(html, "twitter:image");

    return {
      ok: Boolean(title || description || image),
      title,
      description,
      image: absolute(image),
      domain: finalUrl.hostname.replace(/^www\./, ""),
    };
  } catch {
    return { ok: false, domain: fallbackDomain };
  }
}

const cachedPreview = unstable_cache(readPreview, ["link-preview"], {
  revalidate: 86_400,
});

export async function GET(request: Request) {
  const slug = new URL(request.url).searchParams.get("slug");
  if (!slug) {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  const preview = await cachedPreview(slug);
  return NextResponse.json(preview, {
    headers: {
      "Cache-Control": "public, s-maxage=86400, stale-while-revalidate=604800",
    },
  });
}
