import type { Metadata } from "next";
import { ContactForm } from "@/components/contact/ContactForm";
import { siteLinks } from "@/data/projects";
import { getDict, getLang } from "@/i18n/server";
import { messages } from "@/i18n/messages";

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLang();
  return {
    title: messages[lang].contact.title,
    description: messages[lang].contact.lead,
  };
}

export default async function ContactPage() {
  const t = await getDict();

  return (
    <div className="mx-auto max-w-content px-5 py-14 sm:px-8 md:py-20">
      <div className="grid gap-10 md:grid-cols-[1.1fr_0.9fr] md:items-start">
        <div>
          <h1
            className="font-display font-bold leading-none text-ink"
            style={{ fontSize: "var(--fs-hero)" }}
          >
            {t.contact.title}
          </h1>
          <p className="mt-4 max-w-md text-ink-muted">{t.contact.lead}</p>
          <div className="mt-8 max-w-md">
            <ContactForm />
          </div>
        </div>

        <aside className="rounded-xl border border-line bg-surface p-6 sm:p-6 mt-6 md:mt-2">
          <p className="font-hand text-xl text-accent">
            {t.contact.linksTitle}
          </p>
          <ul className="mt-5 space-y-3">
            <li>
              <a
                href={siteLinks.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-ink transition-colors hover:text-accent"
              >
                GitHub
                <span className="text-ink-muted">— Yannn25</span>
              </a>
            </li>
            <li>
              <a
                href={siteLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-ink transition-colors hover:text-accent"
              >
                LinkedIn
                <span className="text-ink-muted">— Yann Edikeu</span>
              </a>
            </li>
            <li>
              <a
                href={`mailto:${siteLinks.email}`}
                className="text-ink transition-colors hover:text-accent"
              >
                Mail{" "}
                <span className="text-ink-muted">— {siteLinks.email}</span>
              </a>
            </li>
          </ul>
        </aside>
      </div>
    </div>
  );
}
