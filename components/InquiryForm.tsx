"use client";

import { useEffect, useRef, useState } from "react";
import { CircleAlert, CircleCheck, LoaderCircle } from "lucide-react";
import { EVENT_TYPES, type EventType, type InquiryPayload } from "@/lib/inquiry";

type FormValues = {
  name: string;
  email: string;
  phone: string;
  eventDate: string;
  guests: string;
  eventType: EventType | "";
  message: string;
};

type FieldErrors = Partial<Record<keyof FormValues, string>>;

type Status = "idle" | "sending" | "success" | "error";

const INITIAL_VALUES: FormValues = {
  name: "",
  email: "",
  phone: "",
  eventDate: "",
  guests: "",
  eventType: "",
  message: "",
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Today's date in the visitor's local time zone, as YYYY-MM-DD. */
function todayISO(): string {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${now.getFullYear()}-${month}-${day}`;
}

function validate(values: FormValues): FieldErrors {
  const errors: FieldErrors = {};

  if (!values.name.trim()) errors.name = "Please enter your name.";

  if (!values.email.trim()) {
    errors.email = "Please enter your email.";
  } else if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = "Please enter a valid email address.";
  }

  if (!values.phone.trim()) {
    errors.phone = "Please enter your phone number.";
  } else if (values.phone.replace(/\D/g, "").length < 7) {
    errors.phone = "Please enter a valid phone number.";
  }

  if (!values.eventDate) {
    errors.eventDate = "Please choose your event date.";
  } else if (values.eventDate < todayISO()) {
    errors.eventDate = "The event date can't be in the past.";
  }

  const guests = Number(values.guests);
  if (!values.guests) {
    errors.guests = "Please enter the number of guests.";
  } else if (!Number.isInteger(guests) || guests < 1) {
    errors.guests = "Guests must be a whole number of at least 1.";
  }

  if (!values.eventType) errors.eventType = "Please choose an event type.";

  return errors;
}

export default function InquiryForm() {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [submittedName, setSubmittedName] = useState("");
  const isSubmitting = useRef(false);
  const dateInput = useRef<HTMLInputElement>(null);

  // Set the date picker's minimum to today. Done after mount because
  // "today" depends on the visitor's clock, not the server's.
  useEffect(() => {
    if (dateInput.current) dateInput.current.min = todayISO();
  }, []);

  function handleChange(
    event: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormValues]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isSubmitting.current) return;

    const validationErrors = validate(values);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      setStatus("idle");
      return;
    }

    const payload: InquiryPayload = {
      name: values.name.trim(),
      email: values.email.trim(),
      phone: values.phone.trim(),
      eventDate: values.eventDate,
      guests: Number(values.guests),
      eventType: values.eventType as EventType,
      message: values.message.trim(),
    };

    isSubmitting.current = true;
    setStatus("sending");

    try {
      const webhookUrl = process.env.NEXT_PUBLIC_WEBHOOK_URL;
      if (!webhookUrl) throw new Error("NEXT_PUBLIC_WEBHOOK_URL is not set");

      const response = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!response.ok) throw new Error(`Webhook responded ${response.status}`);

      setSubmittedName(payload.name);
      setStatus("success");
    } catch (error) {
      console.error("Inquiry submission failed:", error);
      setStatus("error");
    } finally {
      isSubmitting.current = false;
    }
  }

  if (status === "success") {
    return (
      <div className="py-6 text-center" role="status">
        <CircleCheck className="mx-auto h-14 w-14 text-green-600" aria-hidden />
        <h3 className="mt-4 font-display text-2xl font-semibold">
          Request received
        </h3>
        <p className="mx-auto mt-3 max-w-md leading-relaxed text-charcoal/75">
          Thanks, {submittedName}! We got your request and will get back to you
          within 24 hours. Check your email for a confirmation.
        </p>
      </div>
    );
  }

  const isSending = status === "sending";

  return (
    <form onSubmit={handleSubmit} noValidate className="grid gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Name" name="name" error={errors.name} className="sm:col-span-2">
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            value={values.name}
            onChange={handleChange}
            {...fieldProps("name", errors.name)}
          />
        </Field>

        <Field label="Email" name="email" error={errors.email}>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            value={values.email}
            onChange={handleChange}
            {...fieldProps("email", errors.email)}
          />
        </Field>

        <Field label="Phone" name="phone" error={errors.phone}>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            value={values.phone}
            onChange={handleChange}
            {...fieldProps("phone", errors.phone)}
          />
        </Field>

        <Field label="Event Date" name="eventDate" error={errors.eventDate}>
          <input
            ref={dateInput}
            id="eventDate"
            name="eventDate"
            type="date"
            value={values.eventDate}
            onChange={handleChange}
            {...fieldProps("eventDate", errors.eventDate)}
          />
        </Field>

        <Field label="Guests" name="guests" error={errors.guests}>
          <input
            id="guests"
            name="guests"
            type="number"
            min={1}
            step={1}
            inputMode="numeric"
            value={values.guests}
            onChange={handleChange}
            {...fieldProps("guests", errors.guests)}
          />
        </Field>

        <Field label="Event Type" name="eventType" error={errors.eventType} className="sm:col-span-2">
          <select
            id="eventType"
            name="eventType"
            value={values.eventType}
            onChange={handleChange}
            {...fieldProps("eventType", errors.eventType)}
          >
            <option value="" disabled>
              Select an event type
            </option>
            {EVENT_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </Field>

        <Field label="Message" name="message" optional className="sm:col-span-2">
          <textarea
            id="message"
            name="message"
            rows={4}
            placeholder="Any special requests? (menu, dietary needs, budget, location...)"
            value={values.message}
            onChange={handleChange}
            {...fieldProps("message")}
          />
        </Field>
      </div>

      {status === "error" && (
        <p
          role="alert"
          className="flex items-start gap-2 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-800 ring-1 ring-red-200"
        >
          <CircleAlert className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
          Something went wrong. Please try again in a moment.
        </p>
      )}

      <button
        type="submit"
        disabled={isSending}
        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-ember px-6 py-3.5 text-base font-semibold text-white shadow-lg shadow-ember/25 transition-colors hover:bg-ember-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ember disabled:cursor-not-allowed disabled:opacity-70"
      >
        {isSending ? (
          <>
            <LoaderCircle className="h-5 w-5 animate-spin" aria-hidden />
            Sending...
          </>
        ) : (
          "Send Inquiry"
        )}
      </button>
    </form>
  );
}

function fieldProps(name: string, error?: string) {
  return {
    "aria-invalid": error ? true : undefined,
    "aria-describedby": error ? `${name}-error` : undefined,
    className: `w-full rounded-xl border bg-cream/40 px-4 py-3 text-base text-charcoal placeholder:text-charcoal/40 transition-colors focus:bg-white focus:outline-none focus:ring-4 ${
      error
        ? "border-red-500 focus:border-red-500 focus:ring-red-500/15"
        : "border-charcoal/15 focus:border-ember focus:ring-ember/15"
    }`,
  };
}

function Field({
  label,
  name,
  error,
  optional,
  className = "",
  children,
}: {
  label: string;
  name: string;
  error?: string;
  optional?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={className}>
      <label htmlFor={name} className="mb-1.5 block text-sm font-medium">
        {label}
        {optional ? (
          <span className="ml-1 font-normal text-charcoal/50">(optional)</span>
        ) : (
          <span className="ml-0.5 text-ember" aria-hidden>
            *
          </span>
        )}
      </label>
      {children}
      {error && (
        <p id={`${name}-error`} className="mt-1.5 text-sm text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}
