import Link from "next/link";

export const metadata = {
  title: "FAQ — Shower Prints Co.",
};

const faqs = [
  {
    q: "What format are the files?",
    a: "All games are delivered as high-resolution PDFs (300 DPI), optimized for home and commercial printing.",
  },
  {
    q: "Can I print them at a copy shop?",
    a: "Absolutely. The PDFs work at any print shop — FedEx Office, Staples, Office Depot, or your local print shop. Just bring the file on a USB stick or email it to yourself.",
  },
  {
    q: "What paper should I use?",
    a: "We recommend 65 lb cardstock for game cards and bingo boards. Regular 20 lb printer paper works fine too if you prefer. For raffle tickets, a slightly heavier paper helps them hold up.",
  },
  {
    q: "Why does my download link expire?",
    a: "Download links expire after 48 hours to protect our intellectual property and keep our prices fair. This is the same model used by most digital template sellers. Please download your file as soon as you receive the email.",
  },
  {
    q: "I didn't receive my email. What should I do?",
    a: "First, check your spam or junk folder — the email comes from hello@showerprintsc.co. If it's been more than 5 minutes and it's not there, email us and we'll resend it manually.",
  },
  {
    q: "Can I get a refund?",
    a: "All sales on digital goods are final, as downloads cannot be \"returned\". If you experience a technical issue that prevents you from accessing your file, contact us and we'll make it right.",
  },
  {
    q: "Can I share the file with friends?",
    a: "The license covers one household/event. You can print as many copies as you need for your single shower event, but please don't share the file with others or resell it.",
  },
  {
    q: "Are these really gender-neutral?",
    a: "Yes! Our designs use earthy greens, warm neutrals, celestial palettes, and woodland themes — no pink, no blue. They work for any baby regardless of gender.",
  },
  {
    q: "How many players can each game support?",
    a: "It varies by game — check the product page. Most include cards or sheets for 16–30 players. You can always print multiple copies if you have a larger shower.",
  },
  {
    q: "Can I customise the templates?",
    a: "The PDFs are not editable by design. If you'd like a custom version (name, date, colours), email us and we'll discuss options.",
  },
];

export default function FAQPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-stone-900 mb-4">
          Frequently Asked Questions
        </h1>
        <p className="text-stone-500">
          Still have a question?{" "}
          <a
            href="mailto:hello@showerprintsc.co"
            className="text-emerald-600 underline"
          >
            Email us
          </a>
          .
        </p>
      </div>

      <div className="space-y-6">
        {faqs.map(({ q, a }) => (
          <div
            key={q}
            className="border-b border-stone-200 pb-6 last:border-none"
          >
            <h2 className="font-bold text-stone-900 text-lg mb-2">{q}</h2>
            <p className="text-stone-600 leading-relaxed">{a}</p>
          </div>
        ))}
      </div>

      <div className="mt-12 text-center">
        <Link
          href="/shop"
          className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-10 py-4 rounded-xl text-lg transition-colors inline-block"
        >
          Shop All Games →
        </Link>
      </div>
    </div>
  );
}
