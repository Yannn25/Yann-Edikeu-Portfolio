"use client";

import { useState, type FormEvent } from "react";
import { useI18n } from "@/i18n/I18nProvider";
import { siteLinks } from "@/data/projects";

type ContactError =
  | "invalid_name"
  | "invalid_email"
  | "invalid_message"
  | "configuration_error"
  | "api_error"
  | "network_error";

type ContactState =
  | { status: "idle" }
  | { status: "success" }
  | { status: "error"; error: ContactError };

type Web3FormsResponse = {
  success?: boolean;
  message?: string;
  body?: { message?: string };
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const WEB3FORMS_URL = "https://api.web3forms.com/submit";

export function ContactForm() {
  const { t } = useI18n();
  const [state, setState] = useState<ContactState>({ status: "idle" });
  const [pending, setPending] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (pending) return;

    const form = event.currentTarget;
    const formData = new FormData(form);
    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const message = String(formData.get("message") ?? "").trim();
    const honeypot = String(formData.get("company") ?? "").trim();

    if (honeypot) {
      setState({ status: "success" });
      form.reset();
      return;
    }

    const error: ContactError | null =
      name.length < 2
        ? "invalid_name"
        : !EMAIL_PATTERN.test(email)
          ? "invalid_email"
          : message.length < 10
            ? "invalid_message"
            : null;

    if (error) {
      setState({ status: "error", error });
      return;
    }

    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;
    if (!accessKey) {
      setState({ status: "error", error: "configuration_error" });
      return;
    }

    setPending(true);
    setState({ status: "idle" });

    try {
      const response = await fetch(WEB3FORMS_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: accessKey,
          name,
          email,
          message,
          subject: `Portfolio — message de ${name}`,
        }),
      });

      let data: Web3FormsResponse;
      try {
        data = (await response.json()) as Web3FormsResponse;
      } catch {
        setState({ status: "error", error: "api_error" });
        return;
      }

      if (response.ok && data.success) {
        setState({ status: "success" });
        form.reset();
        return;
      }

      setState({ status: "error", error: "api_error" });
    } catch {
      setState({ status: "error", error: "network_error" });
    } finally {
      setPending(false);
    }
  };

  const errorMessage =
    state.status === "error"
      ? state.error === "invalid_name"
        ? t.contact.form.invalidName
        : state.error === "invalid_email"
          ? t.contact.form.invalidEmail
          : state.error === "invalid_message"
            ? t.contact.form.invalidMessage
            : t.contact.form.error
      : null;

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="grid gap-x-4 gap-y-4 sm:grid-cols-2"
    >
      <div>
        <label
          htmlFor="name"
          className="mb-1.5 block text-sm font-semibold text-ink"
        >
          {t.contact.form.name}
        </label>
        <input
          id="name"
          name="name"
          type="text"
          autoComplete="name"
          required
          className="w-full rounded-md border border-line bg-surface px-4 py-2.5 text-ink transition-colors focus:border-accent focus:outline-none"
        />
      </div>

      <div>
        <label
          htmlFor="email"
          className="mb-1.5 block text-sm font-semibold text-ink"
        >
          {t.contact.form.email}
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          required
          className="w-full rounded-md border border-line bg-surface px-4 py-2.5 text-ink transition-colors focus:border-accent focus:outline-none"
        />
      </div>

      <div className="sm:col-span-2">
        <label
          htmlFor="message"
          className="mb-1.5 block text-sm font-semibold text-ink"
        >
          {t.contact.form.message}
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          required
          className="w-full resize-y rounded-md border border-line bg-surface px-4 py-3 text-ink transition-colors focus:border-accent focus:outline-none"
        />
      </div>

      <input
        type="text"
        name="company"
        tabIndex={-1}
        autoComplete="off"
        className="hp-field"
        aria-hidden="true"
      />

      <button
        type="submit"
        disabled={pending}
        className="w-fit rounded-full bg-accent px-7 py-2.5 font-display text-2xl leading-none text-bg transition-colors hover:bg-accent-strong disabled:cursor-wait disabled:opacity-70"
      >
        {pending ? t.contact.form.sending : t.contact.form.send}
      </button>

      <div aria-live="polite" className="min-h-6 sm:col-span-2">
        {state.status === "success" ? (
          <p className="text-sm font-semibold text-accent">
            {t.contact.form.success}
          </p>
        ) : null}
        {errorMessage ? (
          <p className="text-sm font-semibold text-red-600 dark:text-red-400">
            {errorMessage}{" "}
            <a className="underline" href={`mailto:${siteLinks.email}`}>
              {siteLinks.email}
            </a>
          </p>
        ) : null}
      </div>
    </form>
  );
}
