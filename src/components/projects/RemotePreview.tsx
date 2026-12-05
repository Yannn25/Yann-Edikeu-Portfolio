"use client";

import { useEffect, useState } from "react";
import { BoatMark } from "@/components/ui/Icons";

type Preview = {
  ok: boolean;
  title?: string;
  description?: string;
  image?: string;
  domain?: string;
};

const cache = new Map<string, Preview>();

export function RemotePreview({
  slug,
  name,
  className = "",
}: {
  slug: string;
  name: string;
  className?: string;
}) {
  const [preview, setPreview] = useState<Preview | null>(cache.get(slug) ?? null);
  const [imageFailed, setImageFailed] = useState(false);

  useEffect(() => {
    if (cache.has(slug)) return;
    let active = true;
    fetch(`/api/link-preview?slug=${encodeURIComponent(slug)}`)
      .then((response) => response.json() as Promise<Preview>)
      .then((data) => {
        cache.set(slug, data);
        if (active) setPreview(data);
      })
      .catch(() => {
        if (active) setPreview({ ok: false });
      });
    return () => {
      active = false;
    };
  }, [slug]);

  if (preview?.image && !imageFailed) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={preview.image}
        alt=""
        loading="lazy"
        referrerPolicy="no-referrer"
        onError={() => setImageFailed(true)}
        className={`h-full w-full object-cover ${className}`}
      />
    );
  }

  return (
    <div
      className={`flex h-full w-full flex-col items-center justify-center gap-2 bg-accent-soft px-6 text-center ${className}`}
    >
      <BoatMark className="h-7 w-10 text-accent" />
      <p className="font-display text-xl leading-none text-ink">{name}</p>
      <p className="font-hand text-base text-ink-muted">
        {preview?.domain ?? preview?.title ?? ""}
      </p>
    </div>
  );
}
