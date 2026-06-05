import Link from "next/link";

export const metadata = {
  title: "All Set — Holiday Content Pack",
};

export default function HolidayThankYouPage() {
  return (
    <div className="max-w-lg mx-auto px-4 py-20 text-center">
      <div className="text-6xl mb-6">✅</div>
      <h1 className="text-3xl font-bold text-gray-900 mb-4">We&apos;ve got everything we need!</h1>
      <p className="text-gray-600 text-lg mb-8 leading-relaxed">
        Your onboarding form is submitted. Check your inbox for a confirmation — we&apos;ll get to work on your holiday posts right away.
      </p>

      <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 mb-8 text-left space-y-3">
        <h2 className="font-bold text-gray-900">What happens next:</h2>
        {[
          "We review your branding details",
          "Your 40 custom holiday graphics are built within 7 business days",
          "Everything arrives by email — organized by date and ready to post",
          "One revision round is included if you want any tweaks",
        ].map((step, i) => (
          <div key={i} className="flex items-start gap-3 text-sm text-gray-700">
            <span className="text-amber-500 font-bold mt-0.5">{i + 1}.</span>
            <span>{step}</span>
          </div>
        ))}
      </div>

      <div className="bg-amber-50 border border-amber-200 rounded-xl p-5 mb-8 text-sm text-amber-900 text-left">
        <strong>Want us to handle the posting too?</strong>
        <p className="mt-1 text-amber-800">
          After your pack is delivered, ask us about monthly social media management — we&apos;ll post your content, grow your audience, and keep your pages active year-round.
        </p>
      </div>

      <Link
        href="/holiday-pack"
        className="text-amber-600 hover:text-amber-500 font-medium text-sm underline"
      >
        ← Back to the Holiday Pack page
      </Link>
    </div>
  );
}
