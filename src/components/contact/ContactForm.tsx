"use client";

import { useActionState, useEffect, useRef } from "react";
import { submitContact, type ContactState } from "@/actions/contact";
import { useI18n } from "@/i18n/I18nProvider";
import { siteLinks } from "@/data/projects";

const initialState: ContactState = { status: "idle" };

export function ContactForm() {
  const { t } = useI18n();
  const [state, formAction, pending] = useActionState(
    submitContact,
    initialState,
  );
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.status === "success") {
      formRef.current?.reset();
    }
  }, [state.status]);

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
    <form ref={formRef} action={formAction} className="grid gap-x-4 gap-y-4 sm:grid-cols-2">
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
