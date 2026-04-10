import Link from "next/link";

export const metadata = {
  title: "How It Works — Shower Prints Co.",
};

export default function HowItWorksPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-stone-900 mb-4">
          How It Works
        </h1>
        <p className="text-stone-500 text-lg">
          From checkout to printed game in under 10 minutes.
        </p>
      </div>

      <div className="space-y-8 mb-16">
        {[
          {
            icon: "🛒",
            step: "Step 1 — Choose your game",
            desc: "Browse our collection of 15 gender-neutral baby shower game printables. Each is $10 and ready to download instantly.",
          },
          {
            icon: "💳",
            step: "Step 2 — Checkout securely",
            desc: "Pay with any major credit or debit card through Stripe — the same payment processor used by Amazon and Shopify. Your card details never touch our servers.",
          },
          {
            icon: "📧",
            step: "Step 3 — Check your email",
            desc: "Within seconds of payment, you'll receive an email with a personal download link for your PDF. Check your spam folder if it doesn't appear within 2 minutes.",
          },
          {
            icon: "📥",
            step: "Step 4 — Download your PDF",
            desc: "Click the link to download your high-resolution printable PDF. You have 48 hours from the time of purchase to download. Save it to your device before the link expires.",
          },
          {
            icon: "🖨️",
            step: "Step 5 — Print & play!",
            desc: "Print at home or take the file to any print shop (FedEx, Staples, Office Depot). We recommend cardstock for a premium feel. Cut, assemble if needed, and enjoy!",
          },
        ].map(({ icon, step, desc }, i) => (
          <div key={i} className="flex gap-5 items-start">
            <div className="w-14 h-14 rounded-2xl bg-emerald-50 border border-emerald-100 flex items-center justify-center text-2xl flex-shrink-0">
              {icon}
            </div>
            <div>
              <h2 className="font-bold text-stone-900 text-lg mb-1">{step}</h2>
              <p className="text-stone-600 leading-relaxed">{desc}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-amber-50 border border-amber-200 rounded-2xl p-6 mb-10">
        <h3 className="font-bold text-amber-900 mb-2 text-lg">
          ⏱ About the 48-hour download window
        </h3>
        <p className="text-amber-800 leading-relaxed">
          To protect our designs and keep prices low, each download link expires
          48 hours after purchase. This is an automated system — we cannot
          manually extend links. Please make sure to download your file promptly
          after purchase. If you have a genuine issue, contact us at{" "}
          <a
            href="mailto:hello@showerprintsc.co"
            className="underline font-medium"
          >
            hello@showerprintsc.co
          </a>
          .
        </p>
      </div>

      <div className="text-center">
        <Link
          href="/shop"
          className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-10 py-4 rounded-xl text-lg transition-colors inline-block"
        >
          Browse All Games — $10 Each →
        </Link>
      </div>
    </div>
  );
}
