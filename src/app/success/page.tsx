import Link from "next/link";
import { Suspense } from "react";

export const metadata = {
  title: "Purchase Complete — Shower Prints Co.",
};

function SuccessContent() {
  return (
    <div className="max-w-lg mx-auto px-4 py-20 text-center">
      <div className="text-6xl mb-6">🎉</div>
      <h1 className="text-3xl font-bold text-stone-900 mb-4">
        You&apos;re all set!
      </h1>
      <p className="text-stone-600 text-lg mb-6 leading-relaxed">
        Your payment was successful. Check your inbox — your download link
        should arrive within a minute.
      </p>

      <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5 mb-8 text-left">
        <div className="flex items-start gap-3">
          <span className="text-xl">⏱</span>
          <div>
            <div className="font-semibold text-amber-900 mb-1">
              Important: 48-hour window
            </div>
            <p className="text-amber-800 text-sm leading-relaxed">
              Your download link expires 48 hours after purchase. Please
              download your PDF before then. Check your spam folder if you
              don&apos;t see the email within a few minutes.
            </p>
          </div>
        </div>
      </div>

      <div className="bg-stone-50 border border-stone-200 rounded-2xl p-5 mb-8 text-left">
        <h3 className="font-semibold text-stone-900 mb-3">
          Printing tips for best results:
        </h3>
        <ul className="space-y-2 text-sm text-stone-600">
          <li className="flex items-start gap-2">
            <span className="text-emerald-500 mt-0.5">✓</span>
            Print on cardstock (65 lb or heavier) for a premium feel
          </li>
          <li className="flex items-start gap-2">
            <span className="text-emerald-500 mt-0.5">✓</span>
            Most office supply stores (FedEx, Staples, Office Depot) offer
            printing services
          </li>
          <li className="flex items-start gap-2">
            <span className="text-emerald-500 mt-0.5">✓</span>
            Choose &quot;fit to page&quot; or &quot;actual size&quot; in print
            settings
          </li>
          <li className="flex items-start gap-2">
            <span className="text-emerald-500 mt-0.5">✓</span>
            Colour printing recommended for best results
          </li>
        </ul>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        <Link
          href="/shop"
          className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold px-6 py-3 rounded-xl transition-colors"
        >
          Shop More Games
        </Link>
        <a
          href="mailto:hello@showerprintsc.co"
          className="bg-white hover:bg-stone-50 text-stone-700 font-semibold px-6 py-3 rounded-xl border border-stone-200 transition-colors"
        >
          Contact Support
        </a>
      </div>
    </div>
  );
}

export default function SuccessPage() {
  return (
    <Suspense fallback={<div className="py-20 text-center text-stone-500">Loading…</div>}>
      <SuccessContent />
    </Suspense>
  );
}
