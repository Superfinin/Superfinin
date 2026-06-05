import Link from "next/link";
import { Suspense } from "react";

export const metadata = {
  title: "Payment Confirmed — Holiday Content Pack",
};

function SuccessContent() {
  return (
    <div className="max-w-lg mx-auto px-4 py-20 text-center">
      <div className="text-6xl mb-6">🎉</div>
      <h1 className="text-3xl font-bold text-gray-900 mb-4">Payment confirmed!</h1>
      <p className="text-gray-600 text-lg mb-8 leading-relaxed">
        Welcome to the Holiday Content Pack. Your branded posts are on their way — but first, we need a few details from you.
      </p>

      <div className="bg-amber-50 border border-amber-200 rounded-2xl p-6 mb-8 text-left">
        <div className="flex items-start gap-3">
          <span className="text-2xl">👋</span>
          <div>
            <div className="font-bold text-amber-900 mb-1 text-lg">One quick step</div>
            <p className="text-amber-800 text-sm leading-relaxed">
              Complete your 5-minute onboarding form so we can customize all 40 holiday posts to your brand. Your pack will be delivered within 7 business days of submission.
            </p>
          </div>
        </div>
      </div>

      <Link
        href="/holiday-pack/onboarding"
        className="block w-full bg-amber-500 hover:bg-amber-400 text-gray-950 font-bold px-8 py-4 rounded-xl text-lg transition-colors shadow-lg shadow-amber-200 mb-4"
      >
        Complete Onboarding Form →
      </Link>
      <p className="text-gray-400 text-sm">Takes about 5 minutes · We&apos;ll also send you a confirmation email</p>
    </div>
  );
}

export default function HolidaySuccessPage() {
  return (
    <Suspense fallback={<div className="py-20 text-center text-gray-500">Loading…</div>}>
      <SuccessContent />
    </Suspense>
  );
}
