"use client";

import { useState, type FormEvent } from "react";
import { CheckIcon } from "@/components/ui/icons";
import { sendContactMessage } from "@/api";

/**
 * ContactForm — a quiet note on cream. Ink text, coral accents, hairline
 * rules; no rainbow selvedge or colour swatches to keep it uncluttered.
 */

interface FormValues {
  name: string;
  email: string;
  orderNumber: string;
  topic: string;
  message: string;
}

const EMPTY: FormValues = {
  name: "",
  email: "",
  orderNumber: "",
  topic: "Sizing & fit",
  message: "",
};

const TOPICS: { label: string }[] = [
  { label: "Sizing & fit" },
  { label: "An existing order" },
  { label: "Returns & exchanges" },
  { label: "Gifting" },
  { label: "Wholesale" },
  { label: "Something else" },
];

function validate(values: FormValues): Partial<Record<keyof FormValues, string>> {
  const errors: Partial<Record<keyof FormValues, string>> = {};
  if (!values.name.trim()) errors.name = "Please tell us your name";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email)) {
    errors.email = "Please enter a valid email address";
  }
  if (values.message.trim().length < 10) {
    errors.message = "Add a little more detail so we can help";
  }
  return errors;
}

export function ContactForm() {
  const [values, setValues] = useState<FormValues>(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<keyof FormValues, string>>>({});
  const [sent, setSent] = useState(false);
  const [pending, setPending] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [website, setWebsite] = useState("");

  const update = (name: keyof FormValues, value: string) => {
    setValues((current) => ({ ...current, [name]: value }));
    if (errors[name]) {
      setErrors((current) => {
        const next = { ...current };
        delete next[name];
        return next;
      });
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const found = validate(values);
    setErrors(found);
    setFormError(null);
    if (Object.keys(found).length > 0) return;
    setPending(true);
    try {
      const result = await sendContactMessage({ ...values, website });
      if (result.ok) {
        setSent(true);
      } else if (result.fieldErrors) {
        const fieldErrors = result.fieldErrors;
        // Order number and topic have no inline error slot, so always show
        // the general message too — the shopper is never left guessing.
        setFormError(
          fieldErrors.orderNumber
            ? `${result.error} ${fieldErrors.orderNumber}`
            : result.error,
        );
        setErrors((current) => {
          const next = { ...current };
          for (const [key, message] of Object.entries(fieldErrors)) {
            if (key in values && typeof message === "string") {
              next[key as keyof FormValues] = message;
            }
          }
          return next;
        });
      } else {
        setFormError(result.error);
      }
    } finally {
      setPending(false);
    }
  };

  if (sent) {
    return (
      <div className="rounded-lg bg-sage-800 p-8 sm:p-10">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-rose-300 text-ivory">
          <CheckIcon className="h-6 w-6" />
        </span>
        <h2 className="font-display mt-6 text-[clamp(1.9rem,3.5vw,2.6rem)] leading-[1.05] text-ink">
          Noted, {values.name.split(" ")[0] || "friend"}. We’ll write back soon.
        </h2>
        <p className="mt-4 max-w-[46ch] text-[0.95rem] leading-relaxed text-body">
          Your note about {values.topic.toLowerCase()} is with the studio. Expect
          a reply at {values.email} within one working day.
        </p>
        <button
          type="button"
          onClick={() => {
            setSent(false);
            setValues(EMPTY);
          }}
          className="mt-8 rounded-full border border-line px-7 py-3 text-[0.85rem] font-medium text-ink transition-colors duration-300 hover:bg-rose-300 hover:text-ivory"
        >
          Write another note
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="relative overflow-hidden rounded-lg border border-line bg-ivory p-5 sm:p-8"
    >
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <input
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      <div className="flex flex-wrap items-end justify-between gap-3">
        <h2 className="font-display text-[clamp(1.6rem,2.6vw,2.1rem)] leading-none text-ink">
          Your note
        </h2>
        <p className="text-[0.82rem] text-body">Takes about a minute</p>
      </div>

      <fieldset className="mt-6">
        <legend className="text-[0.85rem] font-medium text-body">
          What is it about?
        </legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {TOPICS.map((topic) => {
            const active = values.topic === topic.label;
            return (
              <button
                key={topic.label}
                type="button"
                onClick={() => update("topic", topic.label)}
                aria-pressed={active}
                className={
                  active
                    ? "rounded-full bg-rose-300 px-4 py-2 text-[0.83rem] font-medium text-ivory transition-colors duration-300"
                    : "rounded-full border border-line bg-transparent px-4 py-2 text-[0.83rem] text-body transition-colors duration-300 hover:border-rose-300 hover:text-ink"
                }
              >
                {topic.label}
              </button>
            );
          })}
        </div>
      </fieldset>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="text-[0.85rem] font-medium text-body"
          >
            Your name
          </label>
          <input
            id="contact-name"
            type="text"
            value={values.name}
            onChange={(e) => update("name", e.target.value)}
            autoComplete="name"
            placeholder="Asha Patel"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "contact-name-error" : undefined}
            className="mt-1 w-full border-b border-line bg-transparent py-3 text-[0.95rem] text-ink outline-none transition-colors placeholder:text-ink/30 focus:border-rose-300"
          />
          {errors.name && (
            <p id="contact-name-error" role="alert" className="mt-1.5 text-[0.8rem] text-rose-300">
              {errors.name}
            </p>
          )}
        </div>
        <div>
          <label
            htmlFor="contact-email"
            className="text-[0.85rem] font-medium text-body"
          >
            Email where we reply
          </label>
          <input
            id="contact-email"
            type="email"
            value={values.email}
            onChange={(e) => update("email", e.target.value)}
            autoComplete="email"
            placeholder="you@example.com"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "contact-email-error" : undefined}
            className="mt-1 w-full border-b border-line bg-transparent py-3 text-[0.95rem] text-ink outline-none transition-colors placeholder:text-ink/30 focus:border-rose-300"
          />
          {errors.email && (
            <p id="contact-email-error" role="alert" className="mt-1.5 text-[0.8rem] text-rose-300">
              {errors.email}
            </p>
          )}
        </div>
      </div>

      <div className="mt-5">
        <label
          htmlFor="contact-order"
          className="text-[0.85rem] font-medium text-body"
        >
          Order number <span className="font-normal text-body">(if you have one)</span>
        </label>
        <input
          id="contact-order"
          type="text"
          value={values.orderNumber}
          onChange={(e) => update("orderNumber", e.target.value)}
          placeholder="AP-02481"
          className="mt-1 w-full border-b border-line bg-transparent py-3 text-[0.95rem] text-ink outline-none transition-colors placeholder:text-ink/30 focus:border-rose-300 sm:max-w-[240px]"
        />
      </div>

      <div className="mt-5">
        <div className="flex items-baseline justify-between gap-4">
          <label
            htmlFor="contact-message"
            className="text-[0.85rem] font-medium text-body"
          >
            Your message
          </label>
          <span className="text-[0.78rem] text-body">
            {values.message.trim().length < 10
              ? "A sentence or two helps"
              : `${values.message.trim().length} characters`}
          </span>
        </div>
        <textarea
          id="contact-message"
          rows={5}
          value={values.message}
          onChange={(e) => update("message", e.target.value)}
          placeholder="Hi — I’m between sizes M and L in linen, usually M on top. What would you suggest for the wrap dress?"
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "contact-message-error" : undefined}
          className="mt-2 w-full rounded-[12px] border border-line bg-surface p-4 text-[0.95rem] leading-relaxed text-ink outline-none transition-colors placeholder:text-ink/30 focus:border-rose-300"
        />
        {errors.message && (
          <p id="contact-message-error" role="alert" className="mt-1.5 text-[0.8rem] text-rose-300">
            {errors.message}
          </p>
        )}
      </div>

      {formError && (
        <p role="alert" className="mt-6 text-[0.8rem] text-rose-300">
          {formError}
        </p>
      )}

      <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
        <button
          type="submit"
          disabled={pending}
          className="rounded-full bg-rose-300 px-10 py-4 text-[0.9rem] font-medium text-ivory transition-colors duration-300 hover:bg-rose-300 disabled:opacity-60"
        >
          {pending ? "Sending…" : "Send message"}
        </button>
        <p className="text-[0.82rem] leading-relaxed text-body">
          No newsletters, no sharing. Just a reply.
        </p>
      </div>
    </form>
  );
}
