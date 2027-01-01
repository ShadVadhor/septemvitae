import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import type { SampleRequestResponse } from "@shared/sampleRequest";
import { useMutation } from "@tanstack/react-query";
import { CheckCircle2, Loader2 } from "lucide-react";
import { useState, type FormEvent } from "react";
import { Section } from "./primitives";

type Variant = "BM7" | "BM8" | "BM6" | "Not sure";

type FormState = {
  fullName: string;
  organization: string;
  email: string;
  phone: string;
  country: string;
  crop: string;
  farmArea: string;
  variant: Variant;
  message: string;
  website: string;
};

const EMPTY: FormState = {
  fullName: "",
  organization: "",
  email: "",
  phone: "",
  country: "",
  crop: "",
  farmArea: "",
  variant: "BM7",
  message: "",
  website: "",
};

const fieldClass =
  "h-12 w-full border border-input bg-white px-3.5 text-[0.9375rem] text-ink outline-none transition-colors placeholder:text-muted-ink/70 focus:border-steel focus:ring-2 focus:ring-steel/15";

function Field({
  id,
  label,
  required,
  children,
  hint,
  error,
}: {
  id: string;
  label: string;
  required?: boolean;
  children: React.ReactNode;
  hint?: string;
  error?: string;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 flex items-baseline justify-between text-[0.8125rem] font-medium text-ink">
        <span>
          {label}
          {required && <span className="ml-0.5 text-steel">*</span>}
        </span>
        {hint && <span className="text-[0.7rem] font-normal text-muted-ink">{hint}</span>}
      </label>
      {children}
      {error && <p className="mt-1.5 text-[0.75rem] text-destructive">{error}</p>}
    </div>
  );
}

function validate(f: FormState): Partial<Record<keyof FormState, string>> {
  const e: Partial<Record<keyof FormState, string>> = {};
  if (f.fullName.trim().length < 2) e.fullName = "Please enter your full name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim())) e.email = "Enter a valid email address.";
  if (f.country.trim().length < 2) e.country = "Please enter your country.";
  if (f.crop.trim().length < 2) e.crop = "Tell us which crop(s) you grow.";
  return e;
}

const CHECKLIST = [
  "Batch certificate of analysis and strain identification",
  "Crop-specific demonstration plan and reference rates",
  "Baseline guidance for treated vs untreated strips",
  "Technical dossier on the nanocarrier platform",
];

export default function SampleForm() {
  const [form, setForm] = useState<FormState>(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [reference, setReference] = useState<string | null>(null);

  const submit = useMutation({
    mutationFn: async (payload: FormState) => {
      const res = await fetch("/api/sample-request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await res.json().catch(() => null)) as SampleRequestResponse | null;
      if (!res.ok || !data || !data.success) {
        throw new Error(data && !data.success ? data.error : "Something went wrong. Please try again.");
      }
      return data;
    },
    onSuccess: data => {
      setReference(data.reference ?? "received");
      setForm(EMPTY);
    },
  });

  const set = <K extends keyof FormState>(key: K, value: FormState[K]) =>
    setForm(prev => ({ ...prev, [key]: value }));

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const found = validate(form);
    setErrors(found);
    if (Object.keys(found).length > 0) return;
    submit.mutate(form);
  };

  return (
    <Section
      id="sample"
      index="06"
      label="Request a sample"
      title="Begin with a field trial, not a promise."
      intro={
        <p>
          Growers, agronomists, distributors and research institutions can request a BM7 sample. Tell us
          about your crop and soil so we can prepare the right programme guidance.
        </p>
      }
    >
      <div className="grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <ul className="border-t hairline-strong">
            {CHECKLIST.map(item => (
              <li key={item} className="flex gap-3 border-b hairline py-4 text-sm text-ink">
                <span className="mt-[7px] h-1.5 w-1.5 shrink-0 bg-steel" aria-hidden />
                {item}
              </li>
            ))}
          </ul>
          <div className="mt-8 text-[0.8125rem] leading-relaxed text-muted-ink">
            <p>
              Samples are provided free of charge, subject to regional review. On receipt, store the
              product sealed, below 30 °C, out of direct sunlight and away from freezing conditions.
            </p>
            <p className="mt-4">
              Direct enquiries:{" "}
              <a className="font-medium text-navy underline-offset-4 hover:underline" href="mailto:contact@aiden.ventures">
                contact@aiden.ventures
              </a>
            </p>
          </div>
        </div>

        <div className="lg:col-span-8">
          {reference ? (
            <div
              className="flex h-full flex-col justify-center border hairline bg-paper p-10 text-center"
              role="status"
            >
              <CheckCircle2 className="mx-auto h-10 w-10 text-steel" strokeWidth={1.5} />
              <h3 className="display mt-5 text-3xl text-ink">Request received.</h3>
              <p className="mx-auto mt-4 max-w-md text-[0.9375rem] leading-relaxed text-ink-soft">
                Thank you. Our team will review your request and contact you by email to confirm sample
                availability and next steps.
              </p>
              {reference !== "received" && (
                <p className="label-mono mt-6 text-steel">Reference {reference}</p>
              )}
              <button
                type="button"
                onClick={() => setReference(null)}
                className="mx-auto mt-8 border-b border-navy/40 pb-0.5 text-sm font-medium text-navy hover:border-navy"
              >
                Submit another request
              </button>
            </div>
          ) : (
            <form onSubmit={onSubmit} noValidate className="grid gap-6 sm:grid-cols-2">
              <Field id="fullName" label="Full name" required error={errors.fullName}>
                <input
                  id="fullName"
                  className={fieldClass}
                  value={form.fullName}
                  onChange={e => set("fullName", e.target.value)}
                  autoComplete="name"
                  maxLength={160}
                />
              </Field>
              <Field id="organization" label="Organisation" hint="Optional">
                <input
                  id="organization"
                  className={fieldClass}
                  value={form.organization}
                  onChange={e => set("organization", e.target.value)}
                  autoComplete="organization"
                  maxLength={200}
                />
              </Field>
              <Field id="email" label="Work email" required error={errors.email}>
                <input
                  id="email"
                  type="email"
                  className={fieldClass}
                  value={form.email}
                  onChange={e => set("email", e.target.value)}
                  autoComplete="email"
                  maxLength={320}
                />
              </Field>
              <Field id="phone" label="Phone" hint="Optional">
                <input
                  id="phone"
                  type="tel"
                  className={fieldClass}
                  value={form.phone}
                  onChange={e => set("phone", e.target.value)}
                  autoComplete="tel"
                  maxLength={60}
                />
              </Field>
              <Field id="country" label="Country" required error={errors.country}>
                <input
                  id="country"
                  className={fieldClass}
                  value={form.country}
                  onChange={e => set("country", e.target.value)}
                  autoComplete="country-name"
                  maxLength={120}
                />
              </Field>
              <Field id="farmArea" label="Farm area" hint="ha or acres">
                <input
                  id="farmArea"
                  className={fieldClass}
                  value={form.farmArea}
                  onChange={e => set("farmArea", e.target.value)}
                  maxLength={120}
                />
              </Field>
              <Field id="crop" label="Primary crop(s)" required error={errors.crop}>
                <input
                  id="crop"
                  className={fieldClass}
                  placeholder="e.g. rice, oil palm, winter wheat"
                  value={form.crop}
                  onChange={e => set("crop", e.target.value)}
                  maxLength={200}
                />
              </Field>
              <Field id="variant" label="Version of interest">
                <Select value={form.variant} onValueChange={v => set("variant", v as Variant)}>
                  <SelectTrigger id="variant" className={`${fieldClass} flex items-center justify-between`}>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="BM7">BM7 · Global agriculture</SelectItem>
                    <SelectItem value="BM8">BM8 · Oil palm</SelectItem>
                    <SelectItem value="BM6">BM6 · Grains &amp; cereals</SelectItem>
                    <SelectItem value="Not sure">Not sure yet</SelectItem>
                  </SelectContent>
                </Select>
              </Field>
              <div className="sm:col-span-2">
                <Field id="message" label="Message" hint="Optional">
                  <textarea
                    id="message"
                    className={`${fieldClass} h-auto min-h-[120px] resize-y py-3`}
                    value={form.message}
                    onChange={e => set("message", e.target.value)}
                    placeholder="Soil type, current nutrition programme, trial goals…"
                    maxLength={2000}
                  />
                </Field>
              </div>

              {/* Honeypot */}
              <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden>
                <label htmlFor="website">Website</label>
                <input
                  id="website"
                  tabIndex={-1}
                  autoComplete="off"
                  value={form.website}
                  onChange={e => set("website", e.target.value)}
                />
              </div>

              <div className="flex flex-col gap-5 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
                <p className="max-w-md text-[0.75rem] leading-relaxed text-muted-ink">
                  By submitting, you agree that AIDEN Digital Labs USA LLC and its service providers
                  (Nanogeios Laboratory USA LLC, Innovarch Sdn Bhd) may process these details to fulfil
                  your request.
                </p>
                <button
                  type="submit"
                  disabled={submit.isPending}
                  className="inline-flex h-12 shrink-0 items-center justify-center gap-2 bg-navy px-7 text-sm font-medium text-white transition-colors hover:bg-ink disabled:opacity-60"
                >
                  {submit.isPending && <Loader2 className="h-4 w-4 animate-spin" />}
                  Submit request
                </button>
              </div>
              {submit.error && (
                <p className="text-sm text-destructive sm:col-span-2" role="alert">
                  We could not submit your request ({submit.error.message}). Please try again or email
                  contact@aiden.ventures.
                </p>
              )}
            </form>
          )}
        </div>
      </div>
    </Section>
  );
}
