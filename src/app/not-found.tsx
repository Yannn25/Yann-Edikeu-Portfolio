import Link from "next/link";
import { BoatScene } from "@/components/ui/Icons";
import { getDict } from "@/i18n/server";

export default async function NotFound() {
  const t = await getDict();

  return (
    <div className="mx-auto flex min-h-[70vh] max-w-content flex-col items-center justify-center px-5 py-20 text-center sm:px-8">
      <p className="font-hand text-xl text-ink-muted">{t.notFound.eyebrow}</p>
      <p
        className="mt-2 font-display font-bold leading-none text-accent"
        style={{ fontSize: "calc(var(--fs-hero) * 1.3)" }}
        aria-hidden="true"
      >
        404
      </p>
      <BoatScene className="h-32 w-52 text-accent sm:h-40 sm:w-64" />
      <h1
        className="mt-6 font-display font-bold leading-[0.9] text-ink"
        style={{ fontSize: "var(--fs-2xl)" }}
      >
        {t.notFound.title}
      </h1>
      <p className="mt-3 max-w-md text-ink-muted">{t.notFound.body}</p>
      <Link
        className="mt-8 rounded-full bg-accent px-8 py-3 font-display text-2xl leading-none text-bg transition-colors hover:bg-accent-strong"
        href="/"
      >
        {t.notFound.cta}
      </Link>
    </div>
  );
}
