import { useId, useState } from "react";
import { COUNTRIES } from "../data/site";
import { FiArrowRight } from "./Icons";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * Mailing-list form. `compact` renders a single email row (used in the
 * footer / home CTA); the full version adds phone, country and SMS consent.
 *
 * NOTE: there's no backend yet — `onSubscribe` is where a Mailchimp /
 * Klaviyo / Laylo call goes. It currently resolves locally.
 */
async function onSubscribe(data) {
  await new Promise((r) => setTimeout(r, 700));
  return data;
}

export function NewsletterForm({ compact = false }) {
  const uid = useId();
  const [form, setForm] = useState({ email: "", phone: "", country: "US", sms: false });
  const [status, setStatus] = useState("idle"); // idle | sending | done
  const [error, setError] = useState("");

  const update = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((f) => ({ ...f, [name]: type === "checkbox" ? checked : value }));
    if (error) setError("");
  };

  const submit = async (e) => {
    e.preventDefault();
    if (!EMAIL_RE.test(form.email.trim())) {
      setError("Enter a valid email address.");
      return;
    }
    if (form.sms && form.phone.replace(/\D/g, "").length < 7) {
      setError("Enter a phone number to get text alerts.");
      return;
    }
    setStatus("sending");
    await onSubscribe(form);
    setStatus("done");
  };

  if (status === "done") {
    return (
      <div role="status" className="py-4">
        <p className="label mb-3 text-ember">You're on the list</p>
        <p className="display text-4xl md:text-5xl">See you first.</p>
        <p className="mt-4 max-w-sm text-ash">
          Drops, shows and unreleased snippets go to {form.email} before anywhere else.
        </p>
      </div>
    );
  }

  const errorId = `${uid}-err`;

  if (compact) {
    return (
      <form onSubmit={submit} noValidate className="w-full max-w-md">
        <label htmlFor={`${uid}-email`} className="sr-only">Email address</label>
        <div className="flex items-center border-b border-bone/40 transition-colors focus-within:border-ember">
          <input
            id={`${uid}-email`}
            name="email"
            type="email"
            autoComplete="email"
            placeholder="Email address"
            value={form.email}
            onChange={update}
            aria-invalid={!!error}
            aria-describedby={error ? errorId : undefined}
            className="h-14 flex-1 bg-transparent text-lg placeholder:text-bone/35 focus:outline-none"
          />
          <button
            type="submit"
            disabled={status === "sending"}
            className="label flex h-14 items-center gap-2 pl-4 text-bone transition-colors hover:text-ember disabled:opacity-50"
          >
            {status === "sending" ? "Joining…" : "Join"} <FiArrowRight className="text-base" />
          </button>
        </div>
        <p id={errorId} className="mt-3 min-h-5 text-sm text-[#ff6b6b]" aria-live="polite">{error}</p>
      </form>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="space-y-5">
      <div>
        <label htmlFor={`${uid}-email`} className="label mb-2.5 block text-ash">Email</label>
        <input
          id={`${uid}-email`}
          name="email"
          type="email"
          autoComplete="email"
          placeholder="you@email.com"
          value={form.email}
          onChange={update}
          aria-invalid={error.includes("email")}
          className="field"
          required
        />
      </div>
      <div className="grid gap-5 sm:grid-cols-[1fr_11rem]">
        <div>
          <label htmlFor={`${uid}-phone`} className="label mb-2.5 block text-ash">
            Phone <span className="normal-case tracking-normal text-bone/30">(optional)</span>
          </label>
          <input
            id={`${uid}-phone`}
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder="(555) 123-4567"
            value={form.phone}
            onChange={update}
            aria-invalid={error.includes("phone")}
            className="field"
          />
        </div>
        <div>
          <label htmlFor={`${uid}-country`} className="label mb-2.5 block text-ash">Country</label>
          <select id={`${uid}-country`} name="country" value={form.country} onChange={update} className="field">
            {COUNTRIES.map(([code, name]) => (
              <option key={code} value={code}>{name}</option>
            ))}
          </select>
        </div>
      </div>

      <label className="flex cursor-pointer items-start gap-3 text-sm text-ash">
        <input
          type="checkbox"
          name="sms"
          checked={form.sms}
          onChange={update}
          className="mt-0.5 size-4 shrink-0 cursor-pointer accent-[#ff5a1f]"
        />
        <span>Text me about drops and ticket pre-sales. Msg &amp; data rates may apply. Reply STOP to opt out.</span>
      </label>

      <p className="min-h-5 text-sm text-[#ff6b6b]" aria-live="polite">{error}</p>

      <button type="submit" disabled={status === "sending"} className="btn btn-ember w-full">
        {status === "sending" ? "Joining…" : "Join the list"}
        {status !== "sending" && <FiArrowRight className="text-base" />}
      </button>
      <p className="text-center text-xs text-bone/40">No spam. Unsubscribe anytime.</p>
    </form>
  );
}
