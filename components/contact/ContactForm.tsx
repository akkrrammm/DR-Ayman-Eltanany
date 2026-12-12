"use client";

import { useId, useRef, useState, type FormEvent } from "react";
import type { ContactFormValues, ContactMethod } from "@/data/contactForm";
import type { ContactFormFieldLabels } from "@/lib/cms/publicSettings";
import { buildWhatsAppMessage, buildWhatsAppUrl } from "@/lib/cms/whatsapp";
import { GlassCard } from "@/components/ui/GlassCard";
import { Icon } from "@/components/icons/Icon";
import { useUiLabels } from "@/components/ui/UiLabelsProvider";
import type { Locale } from "@/lib/i18n/config";
import type { Localized } from "@/lib/types";
import { cn } from "@/lib/utils";

// No "email" choice: the form has no email field, so the clinic could not reply that way.
const CONTACT_METHODS: ContactMethod[] = ["whatsapp", "phone"];
const METHOD_LABEL = { whatsapp: "contact_method_whatsapp", phone: "contact_method_phone", email: "contact_method_email" } as const;

type TextField = "fullName" | "phone" | "preferredDate" | "message";
type ErrorField = TextField | "preferredClinic";

const inputClasses =
  // 16px on phones: iOS Safari zooms the page into any field smaller than that.
  "glass-panel w-full rounded-2xl border-transparent px-4 py-3 text-base text-brand-ink placeholder:text-brand-muted/70 sm:text-sm " +
  "outline-none transition-all duration-300 focus-visible:-translate-y-0.5 focus-visible:shadow-glass-lg " +
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-accent";

interface ContactFormProps {
  locale: Locale;
  /** Labels, placeholders and required/optional state per field — Global Settings → Contact Form. */
  fieldLabels: ContactFormFieldLabels;
  successMessage: Localized;
  errorMessage: Localized;
  /** The WhatsApp message, with {{name}} {{phone}} {{clinic}} {{contactMethod}} {{date}} {{message}} placeholders. */
  whatsappTemplate: Localized;
  /** wa.me link built from the WhatsApp number in Global Settings → Contact Information. */
  whatsappHref: string;
  /** Clinic names (Content → Clinic Locations); the choice is shown when there is more than one. */
  clinics?: Localized[];
}

/**
 * The appointment request form. Nothing is sent to a server: it validates
 * the answers, fills in the CMS's WhatsApp template and opens WhatsApp with
 * the message ready, so the patient decides what to send.
 */
export function ContactForm({ locale, fieldLabels, successMessage, errorMessage, whatsappTemplate, whatsappHref, clinics = [] }: ContactFormProps) {
  const formId = useId();
  const labels = useUiLabels();
  const [values, setValues] = useState<ContactFormValues>({
    fullName: "",
    phone: "",
    preferredClinic: "",
    preferredContact: "whatsapp",
    preferredDate: "",
    message: "",
  });
  const [errors, setErrors] = useState<Partial<Record<ErrorField, string>>>({});
  const showClinics = clinics.length > 1;
  const [showFixMessage, setShowFixMessage] = useState(false);
  const [sent, setSent] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  function update<K extends keyof ContactFormValues>(key: K, value: ContactFormValues[K]) {
    setValues((prev) => ({ ...prev, [key]: value }));
    setSent(false);
  }

  function validate(): boolean {
    const nextErrors: typeof errors = {};
    for (const field of ["fullName", "phone", "preferredDate", "message"] as const) {
      if (fieldLabels[field].required && !values[field].trim()) nextErrors[field] = labels.form_required[locale];
    }
    if (showClinics && fieldLabels.preferredClinic.required && !values.preferredClinic) nextErrors.preferredClinic = labels.form_required[locale];
    // A phone number, when given, must be long enough to call back.
    if (!nextErrors.phone && values.phone.trim() && values.phone.replace(/[^\d]/g, "").length < 8) {
      nextErrors.phone = labels.form_invalid_phone[locale];
    }

    setErrors(nextErrors);
    const isValid = Object.keys(nextErrors).length === 0;
    setShowFixMessage(!isValid);
    return isValid;
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!validate()) {
      // Bring the first field to fix into view (on phones it is usually above the button).
      requestAnimationFrame(() => {
        const first = formRef.current?.querySelector<HTMLElement>("[aria-invalid=\"true\"], fieldset[data-invalid=\"true\"] button");
        first?.scrollIntoView({ behavior: "smooth", block: "center" });
        first?.focus({ preventScroll: true });
      });
      return;
    }

    const message = buildWhatsAppMessage(whatsappTemplate[locale], {
      name: values.fullName,
      phone: values.phone,
      clinic: values.preferredClinic,
      contactMethod: labels[METHOD_LABEL[values.preferredContact]][locale],
      date: values.preferredDate,
      message: values.message,
    });
    window.open(buildWhatsAppUrl(whatsappHref, message), "_blank", "noopener,noreferrer");
    setSent(true);
  }

  const errorProps = (field: TextField, id: string) => ({
    "aria-invalid": Boolean(errors[field]),
    "aria-required": fieldLabels[field].required,
    "aria-describedby": errors[field] ? `${formId}-${id}-error` : undefined,
  });
  const errorText = (field: TextField, id: string) =>
    errors[field] ? (
      <p id={`${formId}-${id}-error`} className="mt-1.5 text-xs font-medium text-danger">
        {errors[field]}
      </p>
    ) : null;
  const invalid = (field: TextField) => errors[field] && "outline outline-2 outline-danger-ring/70";

  return (
    <form ref={formRef} onSubmit={handleSubmit} noValidate>
      <GlassCard hover={false} className="flex flex-col gap-5 p-6 sm:p-8">
        <div>
          <label htmlFor={`${formId}-name`} className="mb-2 block text-sm font-semibold text-brand-ink">
            {fieldLabels.fullName.label[locale]}
          </label>
          <input
            id={`${formId}-name`}
            type="text"
            autoComplete="name"
            value={values.fullName}
            onChange={(event) => update("fullName", event.target.value)}
            placeholder={fieldLabels.fullName.placeholder[locale]}
            {...errorProps("fullName", "name")}
            className={cn(inputClasses, invalid("fullName"))}
          />
          {errorText("fullName", "name")}
        </div>

        <div>
          <label htmlFor={`${formId}-phone`} className="mb-2 block text-sm font-semibold text-brand-ink">
            {fieldLabels.phone.label[locale]}
          </label>
          <input
            id={`${formId}-phone`}
            type="tel"
            dir="ltr"
            autoComplete="tel"
            value={values.phone}
            onChange={(event) => update("phone", event.target.value)}
            placeholder={fieldLabels.phone.placeholder[locale]}
            {...errorProps("phone", "phone")}
            className={cn(inputClasses, "text-start", invalid("phone"))}
          />
          {errorText("phone", "phone")}
        </div>

        {showClinics && (
          <fieldset data-invalid={Boolean(errors.preferredClinic)} aria-describedby={errors.preferredClinic ? `${formId}-clinic-error` : undefined}>
            <legend className="mb-2 block text-sm font-semibold text-brand-ink">{fieldLabels.preferredClinic.label[locale]}</legend>
            <div className="grid gap-2 sm:grid-cols-2">
              {clinics.map((clinic) => {
                const name = clinic[locale];
                const active = values.preferredClinic === name;
                return (
                  <button
                    key={clinic.en}
                    type="button"
                    onClick={() => update("preferredClinic", active ? "" : name)}
                    aria-pressed={active}
                    className={cn(
                      "flex min-h-11 items-center justify-center gap-2 rounded-xl px-3 py-2.5 text-sm font-semibold transition-all duration-300",
                      active ? "bg-brand-navy text-white shadow-glass" : "glass-panel text-brand-ink-soft hover:text-brand-accent-strong"
                    )}
                  >
                    <Icon name="map-pin" className="h-4 w-4 shrink-0" />
                    {name}
                  </button>
                );
              })}
            </div>
            {errors.preferredClinic && (
              <p id={`${formId}-clinic-error`} className="mt-1.5 text-xs font-medium text-danger">
                {errors.preferredClinic}
              </p>
            )}
          </fieldset>
        )}

        <fieldset>
          <legend className="mb-2 block text-sm font-semibold text-brand-ink">{fieldLabels.preferredContact.label[locale]}</legend>
          <div className="grid grid-cols-2 gap-2">
            {CONTACT_METHODS.map((method) => {
              const active = values.preferredContact === method;
              return (
                <button
                  key={method}
                  type="button"
                  onClick={() => update("preferredContact", method)}
                  aria-pressed={active}
                  className={cn(
                    "min-h-11 rounded-xl px-3 py-2.5 text-sm font-semibold leading-tight transition-all duration-300",
                    active ? "bg-brand-navy text-white shadow-glass" : "glass-panel text-brand-ink-soft hover:text-brand-accent-strong"
                  )}
                >
                  {labels[METHOD_LABEL[method]][locale]}
                </button>
              );
            })}
          </div>
        </fieldset>

        <div>
          <label htmlFor={`${formId}-date`} className="mb-2 block text-sm font-semibold text-brand-ink">
            {fieldLabels.preferredDate.label[locale]}
          </label>
          <input
            id={`${formId}-date`}
            type="date"
            value={values.preferredDate}
            onChange={(event) => update("preferredDate", event.target.value)}
            {...errorProps("preferredDate", "date")}
            className={cn(inputClasses, invalid("preferredDate"))}
          />
          {errorText("preferredDate", "date")}
        </div>

        <div>
          <label htmlFor={`${formId}-message`} className="mb-2 block text-sm font-semibold text-brand-ink">
            {fieldLabels.message.label[locale]}
          </label>
          <textarea
            id={`${formId}-message`}
            rows={4}
            value={values.message}
            onChange={(event) => update("message", event.target.value)}
            placeholder={fieldLabels.message.placeholder[locale]}
            {...errorProps("message", "message")}
            className={cn(inputClasses, "resize-none", invalid("message"))}
          />
          {errorText("message", "message")}
        </div>

        {showFixMessage && (
          <p role="alert" className="flex items-start gap-2 text-sm font-medium text-danger">
            <Icon name="close" className="mt-0.5 h-4 w-4 shrink-0" />
            {errorMessage[locale]}
          </p>
        )}

        {sent && (
          <div role="status" className="chip flex items-start gap-3 rounded-2xl p-4">
            <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0" />
            <div>
              <p className="text-sm font-bold text-brand-ink">{labels.form_success_title[locale]}</p>
              <p className="mt-1 text-xs leading-relaxed text-brand-muted">{successMessage[locale]}</p>
            </div>
          </div>
        )}

        <button
          type="submit"
          className="group relative mt-1 inline-flex items-center justify-center gap-2.5 rounded-full bg-brand-accent px-6 py-3.5 font-heading text-sm font-semibold text-white shadow-glass transition-all duration-500 hover:-translate-y-0.5 hover:bg-brand-accent-hover hover:shadow-glass-lg active:translate-y-0 active:bg-brand-accent-hover"
        >
          <Icon name="whatsapp" className="h-4 w-4" />
          {labels.form_submit[locale]}
        </button>
      </GlassCard>
    </form>
  );
}
