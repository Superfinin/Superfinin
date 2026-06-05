"use client";

import { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";

const businessTypes = [
  "Restaurant / Cafe / Bar",
  "Salon / Spa / Beauty Studio",
  "Fitness Studio / Gym",
  "Retail Boutique / Shop",
  "Real Estate Agent / Broker",
  "Dental / Chiropractic / Wellness",
  "Insurance / Financial Services",
  "Pet Store / Grooming",
  "Local Service Business",
  "Other",
];

const toneOptions = [
  { value: "Professional", desc: "Clean, polished, trust-focused" },
  { value: "Friendly & Casual", desc: "Warm, approachable, conversational" },
  { value: "Fun & Playful", desc: "Energetic, upbeat, emoji-friendly" },
  { value: "Elegant & Upscale", desc: "Refined, minimal, sophisticated" },
];

type FormState = {
  businessName: string;
  contactName: string;
  contactEmail: string;
  phone: string;
  businessType: string;
  cityState: string;
  instagramHandle: string;
  facebookPage: string;
  brandColors: string;
  brandFonts: string;
  businessBio: string;
  tonePreference: string;
  brandingFilesLink: string;
  additionalNotes: string;
};

const empty: FormState = {
  businessName: "",
  contactName: "",
  contactEmail: "",
  phone: "",
  businessType: "",
  cityState: "",
  instagramHandle: "",
  facebookPage: "",
  brandColors: "",
  brandFonts: "",
  businessBio: "",
  tonePreference: "",
  brandingFilesLink: "",
  additionalNotes: "",
};

export default function OnboardingPage() {
  const router = useRouter();
  const [form, setForm] = useState<FormState>(empty);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function set(field: keyof FormState) {
    return (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
      setForm((prev) => ({ ...prev, [field]: e.target.value }));
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/holiday-intake", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        router.push("/holiday-pack/thank-you");
      } else {
        setError(data.error ?? "Something went wrong. Please try again.");
        setLoading(false);
      }
    } catch {
      setError("Something went wrong. Please try again.");
      setLoading(false);
    }
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-16">
      <div className="mb-10">
        <div className="inline-block bg-amber-100 text-amber-800 text-sm font-semibold px-3 py-1 rounded-full mb-4">
          Step 2 of 2
        </div>
        <h1 className="text-3xl font-bold text-gray-900 mb-3">Tell us about your business</h1>
        <p className="text-gray-600 leading-relaxed">
          This takes about 5 minutes. The more detail you give us, the better your holiday posts will look.
          Your pack will be delivered within <strong>7 business days</strong> of this submission.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">

        {/* Business Details */}
        <section>
          <h2 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-4">Business Details</h2>
          <div className="space-y-4">
            <Field label="Business Name" required>
              <input
                type="text"
                value={form.businessName}
                onChange={set("businessName")}
                placeholder="e.g. Main Street Salon"
                required
                className={inputCls}
              />
            </Field>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Field label="Your Name" required>
                <input
                  type="text"
                  value={form.contactName}
                  onChange={set("contactName")}
                  placeholder="First and last name"
                  required
                  className={inputCls}
                />
              </Field>
              <Field label="Your Email" required>
                <input
                  type="email"
                  value={form.contactEmail}
                  onChange={set("contactEmail")}
                  placeholder="you@yourbusiness.com"
                  required
                  className={inputCls}
                />
              </Field>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Field label="Phone Number" hint="Optional">
                <input
                  type="tel"
                  value={form.phone}
                  onChange={set("phone")}
                  placeholder="(555) 000-0000"
                  className={inputCls}
                />
              </Field>
              <Field label="City & State" required>
                <input
                  type="text"
                  value={form.cityState}
                  onChange={set("cityState")}
                  placeholder="e.g. Austin, TX"
                  required
                  className={inputCls}
                />
              </Field>
            </div>

            <Field label="Business Type" required>
              <select
                value={form.businessType}
                onChange={set("businessType")}
                required
                className={inputCls}
              >
                <option value="">Select your business type…</option>
                {businessTypes.map((t) => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
            </Field>

            <Field
              label="Business Bio"
              required
              hint="2–3 sentences about what you do, who you serve, and what makes you different"
            >
              <textarea
                value={form.businessBio}
                onChange={set("businessBio")}
                rows={4}
                required
                placeholder="e.g. We're a family-owned hair salon in downtown Austin specializing in color and cuts for women and men. We've been serving the community for 12 years and pride ourselves on a relaxed, welcoming atmosphere."
                className={inputCls}
              />
            </Field>
          </div>
        </section>

        {/* Social Media */}
        <section>
          <h2 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-4">Social Media</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Field label="Instagram Handle" hint="Optional">
              <input
                type="text"
                value={form.instagramHandle}
                onChange={set("instagramHandle")}
                placeholder="@yourhandle"
                className={inputCls}
              />
            </Field>
            <Field label="Facebook Page Name" hint="Optional">
              <input
                type="text"
                value={form.facebookPage}
                onChange={set("facebookPage")}
                placeholder="Main Street Salon"
                className={inputCls}
              />
            </Field>
          </div>
        </section>

        {/* Branding */}
        <section>
          <h2 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-4">Branding</h2>
          <div className="space-y-4">
            <Field
              label="Brand Colors"
              required
              hint="Hex codes preferred (e.g. #1A2B3C), or describe them (navy blue and gold)"
            >
              <input
                type="text"
                value={form.brandColors}
                onChange={set("brandColors")}
                placeholder="e.g. #2D4A8A (navy) and #C9A84C (gold)"
                required
                className={inputCls}
              />
            </Field>

            <Field label="Brand Fonts" hint="Optional — leave blank if unsure">
              <input
                type="text"
                value={form.brandFonts}
                onChange={set("brandFonts")}
                placeholder="e.g. Playfair Display for headings, Lato for body"
                className={inputCls}
              />
            </Field>

            <Field
              label="Branding Files Link"
              hint="Share a Google Drive, Dropbox, or WeTransfer link with your logo files (PNG or SVG preferred). If you don't have a shareable link, email your files to us directly."
            >
              <input
                type="url"
                value={form.brandingFilesLink}
                onChange={set("brandingFilesLink")}
                placeholder="https://drive.google.com/..."
                className={inputCls}
              />
            </Field>

            <Field label="Content Tone" required>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {toneOptions.map(({ value, desc }) => (
                  <label
                    key={value}
                    className={`flex items-start gap-3 border rounded-xl p-4 cursor-pointer transition-colors ${
                      form.tonePreference === value
                        ? "border-amber-400 bg-amber-50"
                        : "border-gray-200 hover:border-gray-300"
                    }`}
                  >
                    <input
                      type="radio"
                      name="tone"
                      value={value}
                      checked={form.tonePreference === value}
                      onChange={set("tonePreference")}
                      required
                      className="mt-0.5 accent-amber-500"
                    />
                    <div>
                      <div className="font-semibold text-gray-900 text-sm">{value}</div>
                      <div className="text-gray-500 text-xs mt-0.5">{desc}</div>
                    </div>
                  </label>
                ))}
              </div>
            </Field>
          </div>
        </section>

        {/* Anything else */}
        <section>
          <h2 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-4">Anything Else?</h2>
          <Field
            label="Additional Notes"
            hint="Specific holidays to prioritize or skip, anything you want us to know, questions for us"
          >
            <textarea
              value={form.additionalNotes}
              onChange={set("additionalNotes")}
              rows={4}
              placeholder="e.g. Please skip Groundhog Day — it's not relevant to our brand. Also, we'd love extra emphasis on Valentine's Day since we run a promotion."
              className={inputCls}
            />
          </Field>
        </section>

        {error && (
          <div className="bg-red-50 border border-red-200 rounded-xl p-4 text-red-700 text-sm">
            {error}
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-amber-500 hover:bg-amber-400 disabled:opacity-60 disabled:cursor-not-allowed text-gray-950 font-bold px-8 py-4 rounded-xl text-lg transition-colors shadow-lg shadow-amber-200"
        >
          {loading ? "Submitting…" : "Submit Onboarding Form →"}
        </button>

        <p className="text-center text-gray-400 text-sm">
          Your pack will be delivered within 7 business days · One revision included
        </p>
      </form>
    </div>
  );
}

const inputCls =
  "w-full border border-gray-200 rounded-xl px-4 py-3 text-gray-900 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent placeholder:text-gray-400 bg-white";

function Field({
  label,
  required,
  hint,
  children,
}: {
  label: string;
  required?: boolean;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="block text-sm font-semibold text-gray-800 mb-1.5">
        {label}
        {required && <span className="text-amber-500 ml-1">*</span>}
      </label>
      {hint && <p className="text-xs text-gray-500 mb-2">{hint}</p>}
      {children}
    </div>
  );
}
