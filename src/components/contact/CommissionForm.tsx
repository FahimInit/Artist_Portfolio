"use client";

import { ArrowRight, CheckCircle2, ChevronDown } from "lucide-react";
import { useState, type FormEvent } from "react";

interface FormValues {
  name: string;
  email: string;
  projectType: string;
  budgetRange: string;
  timeline: string;
  brief: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

const INITIAL_VALUES: FormValues = {
  name: "",
  email: "",
  projectType: "Editorial Illustration",
  budgetRange: "$3,000 – $6,000",
  timeline: "",
  brief: "",
};

const PROJECT_TYPES = [
  "Editorial Illustration",
  "Book Cover & Interior",
  "Character Design",
  "Brand & Packaging Art",
  "Other Commercial Commission",
];

const BUDGET_RANGES = [
  "$1,500 – $3,000",
  "$3,000 – $6,000",
  "$6,000 – $12,000",
  "$12,000+ / Buyout",
];

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function CommissionForm() {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedData, setSubmittedData] = useState<FormValues | null>(null);

  const validate = (data: FormValues): FormErrors => {
    const nextErrors: FormErrors = {};

    if (!data.name.trim()) {
      nextErrors.name = "Please enter your name or studio contact.";
    }
    if (!data.email.trim() || !EMAIL_PATTERN.test(data.email.trim())) {
      nextErrors.email = "Please provide a valid email address.";
    }
    if (!data.projectType.trim()) {
      nextErrors.projectType = "Please select a project category.";
    }
    if (!data.budgetRange.trim()) {
      nextErrors.budgetRange = "Please select an estimated budget range.";
    }
    if (!data.timeline.trim()) {
      nextErrors.timeline = "Please share a target delivery or print date.";
    }
    if (data.brief.trim().length < 15) {
      nextErrors.brief =
        "Please include a concise brief (at least 15 characters) covering deliverables and usage.";
    }

    return nextErrors;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    setSubmittedData(values);
  };

  const handleFieldChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  if (submittedData) {
    return (
      <div
        data-testid="commission-confirmation"
        className="border border-[#DEDAD0] bg-[#F3F1EC] p-8 sm:p-10"
      >
        <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#A8543B]">
          <CheckCircle2 className="h-4 w-4" strokeWidth={1.5} />
          <span>Commission Dossier Logged</span>
        </div>

        <h2 className="mt-4 font-serif text-3xl tracking-[-0.02em] text-[#18181B]">
          Thank you, {submittedData.name}.
        </h2>

        <p className="mt-4 text-sm leading-relaxed text-[#6B6A65] sm:text-base">
          Your{" "}
          <span className="font-medium text-[#18181B]">
            {submittedData.projectType}
          </span>{" "}
          brief ({submittedData.budgetRange}) for{" "}
          <span className="font-medium text-[#18181B]">
            {submittedData.timeline}
          </span>{" "}
          has been logged. Elena reviews all commercial briefs personally and
          responds from{" "}
          <span className="font-mono text-xs text-[#18181B]">
            hello@elenavance.art
          </span>{" "}
          within 1–2 business days.
        </p>

        <div className="mt-8 border-t border-[#DEDAD0] pt-6">
          <button
            type="button"
            onClick={() => {
              setSubmittedData(null);
              setValues(INITIAL_VALUES);
              setErrors({});
            }}
            className="font-mono text-xs uppercase tracking-[0.14em] text-[#18181B] underline decoration-[#D4D0C7] underline-offset-4 transition-colors hover:text-[#A8543B] hover:decoration-[#A8543B]"
          >
            Submit another inquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      data-testid="commission-form"
      className="space-y-6 border border-[#E6E3DC] bg-[#FAF9F6] p-6 sm:p-8"
    >
      <div className="flex items-center justify-between border-b border-[#E6E3DC] pb-4 font-mono text-[10px] uppercase tracking-[0.16em] text-[#6B6A65]">
        <span className="text-[#A8543B]">Studio Intake Sheet</span>
        <span>Form No. IV-27</span>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div>
          <label
            htmlFor="name"
            className="block font-mono text-[10px] uppercase tracking-[0.14em] text-[#6B6A65]"
          >
            Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            value={values.name}
            onChange={(e) => handleFieldChange("name", e.target.value)}
            placeholder="Clara Chen, Art Director"
            aria-invalid={Boolean(errors.name)}
            className="mt-2 block w-full border border-[#E6E3DC] bg-[#F3F1EC]/70 px-4 py-3 text-sm text-[#18181B] placeholder:text-[#6B6A65]/60 transition-colors focus:border-[#A8543B] focus:bg-[#FAF9F6] focus:outline-none"
          />
          {errors.name && (
            <p role="alert" className="mt-1.5 text-xs text-[#A8543B]">
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="email"
            className="block font-mono text-[10px] uppercase tracking-[0.14em] text-[#6B6A65]"
          >
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            value={values.email}
            onChange={(e) => handleFieldChange("email", e.target.value)}
            placeholder="clara@publication.com"
            aria-invalid={Boolean(errors.email)}
            className="mt-2 block w-full border border-[#E6E3DC] bg-[#F3F1EC]/70 px-4 py-3 text-sm text-[#18181B] placeholder:text-[#6B6A65]/60 transition-colors focus:border-[#A8543B] focus:bg-[#FAF9F6] focus:outline-none"
          />
          {errors.email && (
            <p role="alert" className="mt-1.5 text-xs text-[#A8543B]">
              {errors.email}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div>
          <label
            htmlFor="projectType"
            className="block font-mono text-[10px] uppercase tracking-[0.14em] text-[#6B6A65]"
          >
            Project Type
          </label>
          <div className="relative mt-2">
            <select
              id="projectType"
              name="projectType"
              value={values.projectType}
              onChange={(e) => handleFieldChange("projectType", e.target.value)}
              className="block w-full appearance-none border border-[#E6E3DC] bg-[#F3F1EC]/70 py-3 pr-10 pl-4 text-sm text-[#18181B] transition-colors focus:border-[#A8543B] focus:bg-[#FAF9F6] focus:outline-none"
            >
              {PROJECT_TYPES.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
            <ChevronDown
              aria-hidden="true"
              strokeWidth={1.5}
              className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-[#6B6A65]"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="budgetRange"
            className="block font-mono text-[10px] uppercase tracking-[0.14em] text-[#6B6A65]"
          >
            Budget Range
          </label>
          <div className="relative mt-2">
            <select
              id="budgetRange"
              name="budgetRange"
              value={values.budgetRange}
              onChange={(e) => handleFieldChange("budgetRange", e.target.value)}
              className="block w-full appearance-none border border-[#E6E3DC] bg-[#F3F1EC]/70 py-3 pr-10 pl-4 text-sm text-[#18181B] transition-colors focus:border-[#A8543B] focus:bg-[#FAF9F6] focus:outline-none"
            >
              {BUDGET_RANGES.map((range) => (
                <option key={range} value={range}>
                  {range}
                </option>
              ))}
            </select>
            <ChevronDown
              aria-hidden="true"
              strokeWidth={1.5}
              className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-[#6B6A65]"
            />
          </div>
        </div>
      </div>

      {/* Tactile Quick-Select Budget Stamp Strip — Symmetrical 4-Column Row */}
      <div>
        <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-[#6B6A65]">
          Quick Tier Stamp
        </span>
        <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
          {BUDGET_RANGES.map((range) => {
            const active = values.budgetRange === range;
            return (
              <button
                key={range}
                type="button"
                onClick={() => handleFieldChange("budgetRange", range)}
                className={`whitespace-nowrap border px-2 py-1.5 text-center font-mono text-[10px] transition-colors ${
                  active
                    ? "border-[#A8543B] bg-[#A8543B] text-[#FAF9F6]"
                    : "border-[#E6E3DC] bg-[#F3F1EC] text-[#6B6A65] hover:border-[#18181B]"
                }`}
              >
                {range}
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <label
          htmlFor="timeline"
          className="block font-mono text-[10px] uppercase tracking-[0.14em] text-[#6B6A65]"
        >
          Target Timeline
        </label>
        <input
          id="timeline"
          name="timeline"
          type="text"
          value={values.timeline}
          onChange={(e) => handleFieldChange("timeline", e.target.value)}
          placeholder="e.g., March 2027 print deadline"
          aria-invalid={Boolean(errors.timeline)}
          className="mt-2 block w-full border border-[#E6E3DC] bg-[#F3F1EC]/70 px-4 py-3 text-sm text-[#18181B] placeholder:text-[#6B6A65]/60 transition-colors focus:border-[#A8543B] focus:bg-[#FAF9F6] focus:outline-none"
        />
        {errors.timeline && (
          <p role="alert" className="mt-1.5 text-xs text-[#A8543B]">
            {errors.timeline}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor="brief"
          className="block font-mono text-[10px] uppercase tracking-[0.14em] text-[#6B6A65]"
        >
          Project Brief
        </label>
        <textarea
          id="brief"
          name="brief"
          rows={5}
          value={values.brief}
          onChange={(e) => handleFieldChange("brief", e.target.value)}
          placeholder="Describe deliverables, dimensions, licensing territory/duration, and creative direction..."
          aria-invalid={Boolean(errors.brief)}
          className="mt-2 block w-full resize-y border border-[#E6E3DC] bg-[#F3F1EC]/70 px-4 py-3 text-sm leading-relaxed text-[#18181B] placeholder:text-[#6B6A65]/60 transition-colors focus:border-[#A8543B] focus:bg-[#FAF9F6] focus:outline-none"
        />
        {errors.brief && (
          <p role="alert" className="mt-1.5 text-xs text-[#A8543B]">
            {errors.brief}
          </p>
        )}
      </div>

      <div className="pt-2">
        <button
          type="submit"
          className="inline-flex items-center gap-2.5 border border-[#18181B] bg-[#18181B] px-7 py-3.5 text-sm font-medium text-[#FAF9F6] transition-colors hover:border-[#A8543B] hover:bg-[#A8543B]"
        >
          <span>Send Commission Inquiry</span>
          <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
        </button>
      </div>
    </form>
  );
}
