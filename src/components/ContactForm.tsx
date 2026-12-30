"use client";
import { useActionState } from "react";
import { sendContact, type ContactState } from "@/app/actions";

const fields = [
  { name: "name", label: "Full Name", type: "text", autoComplete: "name", min: 2, max: 100 },
  { name: "email", label: "Email Address", type: "email", autoComplete: "email", min: 3, max: 200 },
  { name: "subject", label: "Subject", type: "text", autoComplete: "off", min: 3, max: 150 },
  { name: "message", label: "Message", type: "textarea", autoComplete: "off", min: 10, max: 5000 },
];

export function ContactForm() {
  const [state, action, pending] = useActionState<ContactState, FormData>(sendContact, { status: "idle" });
  return (
    <form action={action} className="card grid gap-4 p-6 sm:p-8">
      {fields.map(({ name, label, type, min, max, autoComplete }) => {
        const error = state.errors?.[name]?.[0];
        const props = {
          id: name, name, required: true, minLength: min, maxLength: max, autoComplete,
          defaultValue: state.values?.[name],
          "aria-invalid": !!error,
          "aria-describedby": error ? `${name}-error` : undefined,
          className: "field",
        };
        return (
          <div key={name} className="grid gap-1.5">
            <label htmlFor={name} className="text-sm font-medium">{label}</label>
            {type === "textarea" ? <textarea rows={5} {...props} /> : <input type={type} {...props} />}
            {error && <p id={`${name}-error`} className="text-sm text-red-600 dark:text-red-400">{error}</p>}
          </div>
        );
      })}
      <input name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px] size-px" />
      <button disabled={pending} className="btn btn-primary justify-center disabled:opacity-60">
        {pending ? "Sending…" : "Send message"}
      </button>
      <p role="status" aria-live="polite" className={state.status === "error" ? "text-sm text-red-600 dark:text-red-400" : "text-sm text-accent"}>
        {!pending && state.message}
      </p>
    </form>
  );
}
