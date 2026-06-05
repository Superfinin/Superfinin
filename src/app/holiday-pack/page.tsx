import { holidays } from "@/lib/holiday-pack";
import HolidayBuyButton from "@/components/HolidayBuyButton";

export const metadata = {
  title: "Done-For-You Holiday Content Pack — 40 Branded Posts, One Price",
  description:
    "Stop scrambling for holiday posts. Get 40 custom-branded social media graphics and captions delivered in 7 days. One-time fee of $399. No subscription.",
};

const niches = [
  { icon: "🍽️", label: "Restaurants & Cafes" },
  { icon: "💇", label: "Salons & Spas" },
  { icon: "🏋️", label: "Fitness Studios" },
  { icon: "🛍️", label: "Retail Boutiques" },
  { icon: "🏠", label: "Real Estate Agents" },
  { icon: "🦷", label: "Dental & Wellness" },
  { icon: "🐾", label: "Pet Stores & Groomers" },
  { icon: "🔧", label: "Local Service Businesses" },
];

const steps = [
  {
    num: "01",
    title: "Purchase",
    desc: "One-time payment of $399. Secure checkout via Stripe. No subscription, no hidden fees.",
  },
  {
    num: "02",
    title: "Complete your onboarding form",
    desc: "A simple 5-minute form. Send your logo, brand colors, business name, and a short bio.",
  },
  {
    num: "03",
    title: "We build your content",
    desc: "Within 7 business days, all 40 posts are custom-designed to your exact brand.",
  },
  {
    num: "04",
    title: "Receive and post all year",
    desc: "You get a date-organized folder of graphics plus a caption guide. Post whenever — or let us handle it.",
  },
];

const faqs = [
  {
    q: "How long until I receive my pack?",
    a: "7 business days from the day you submit your branding information via the onboarding form.",
  },
  {
    q: "What do I need to send you?",
    a: "Your logo (PNG or SVG preferred), your brand colors, your business name, and a short bio. You'll fill this out in a simple form right after purchase — it takes about 5 minutes.",
  },
  {
    q: "What format will I receive the files in?",
    a: "High-resolution PNG files, organized by holiday date. You'll also receive a PDF caption guide so you know exactly what to write for each post.",
  },
  {
    q: "What social media platforms are these sized for?",
    a: "Instagram feed (1080×1080), Facebook post, and Instagram/Facebook Stories (1080×1920). The two platforms that matter most for local businesses.",
  },
  {
    q: "What if I want changes after delivery?",
    a: "One round of revisions is included with every order. Just let me know what you'd like adjusted and I'll turn it around within 3 business days.",
  },
  {
    q: "Is this a subscription?",
    a: "No. It's a one-time payment of $399. You own the content forever — no ongoing fees.",
  },
  {
    q: "What if I don't have a professional logo?",
    a: "No problem. Send whatever you have — even a simple text-based logo or a JPG from your website. We'll work with it.",
  },
  {
    q: "Can you also post the content for me?",
    a: "Yes. After your pack is delivered, I offer monthly social media management — posting, scheduling, and basic engagement. Mention it in your onboarding form and I'll follow up with details.",
  },
  {
    q: "What's your refund policy?",
    a: "Because this is custom work, refunds are not available once design has begun. The revision round is there to make sure you're happy with the result. If there's a quality issue on our end, we'll make it right.",
  },
];

const categoryLabel: Record<string, string> = {
  Major: "Major Holidays",
  Business: "Business & Awareness Days",
  Fun: "Fun & Viral Holidays",
};

const categoryColor: Record<string, string> = {
  Major: "bg-blue-50 text-blue-800 border-blue-100",
  Business: "bg-emerald-50 text-emerald-800 border-emerald-100",
  Fun: "bg-amber-50 text-amber-800 border-amber-100",
};

const grouped = holidays.reduce<Record<string, typeof holidays>>((acc, h) => {
  if (!acc[h.category]) acc[h.category] = [];
  acc[h.category].push(h);
  return acc;
}, {});

export default function HolidayPackPage() {
  return (
    <div className="bg-white">

      {/* ── HERO ─────────────────────────────────────────────────────── */}
      <section className="bg-gray-950 text-white py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-amber-500/20 text-amber-400 text-sm font-semibold px-4 py-1.5 rounded-full mb-6 border border-amber-500/30">
            <span>✦</span>
            <span>One-time offer for local businesses</span>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6">
            A full year of holiday posts —{" "}
            <span className="text-amber-400">done for you, branded to your business</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto mb-8 leading-relaxed">
            40 custom-branded social media graphics + ready-to-post captions. One payment. Delivered in 7 days. No subscription, no monthly fees.
          </p>

          <div className="flex flex-col items-center gap-4">
            <HolidayBuyButton label="Get My Holiday Pack — $399" />
            <p className="text-gray-500 text-sm">
              One-time fee · No subscription · 7-day delivery · 1 revision included
            </p>
          </div>

          <div className="mt-12 grid grid-cols-3 gap-6 max-w-lg mx-auto text-center">
            {[
              { num: "40", label: "Holiday Posts" },
              { num: "7", label: "Day Delivery" },
              { num: "$399", label: "One-Time" },
            ].map(({ num, label }) => (
              <div key={label}>
                <div className="text-3xl font-bold text-amber-400">{num}</div>
                <div className="text-gray-400 text-sm mt-1">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHO IT'S FOR ─────────────────────────────────────────────── */}
      <section className="py-14 px-4 bg-slate-50 border-y border-slate-100">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-slate-500 text-sm font-semibold uppercase tracking-wider mb-6">Built for local businesses like yours</p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {niches.map(({ icon, label }) => (
              <div key={label} className="flex flex-col items-center gap-2 bg-white border border-slate-200 rounded-xl py-4 px-3 text-sm font-medium text-slate-700">
                <span className="text-2xl">{icon}</span>
                {label}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── THE PROBLEM ──────────────────────────────────────────────── */}
      <section className="py-20 px-4 max-w-3xl mx-auto">
        <div className="mb-6 text-amber-500 font-bold text-sm uppercase tracking-wider">Sound familiar?</div>
        <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6 leading-tight">
          Be honest — how many holidays did you miss last year?
        </h2>
        <div className="prose prose-slate prose-lg max-w-none text-gray-600 space-y-4">
          <p>
            Valentine&apos;s Day came and went. Halloween snuck up on you. Christmas? You posted something generic on December 23rd and hoped for the best.
          </p>
          <p>
            Meanwhile, businesses in your area were consistently showing up in feeds — getting likes, building loyalty, and staying top of mind.
          </p>
          <p>
            Holiday posts aren&apos;t just about being festive. They&apos;re one of the most reliable ways to get organic reach without paying for ads. People share them. They comment. They show their friends.
          </p>
          <p>
            But designing custom graphics, writing captions, and staying organized across 40 holidays per year? That&apos;s hours of work most business owners just don&apos;t have.
          </p>
        </div>
      </section>

      {/* ── THE SOLUTION ─────────────────────────────────────────────── */}
      <section className="py-20 px-4 bg-gray-950 text-white">
        <div className="max-w-3xl mx-auto">
          <div className="mb-6 text-amber-400 font-bold text-sm uppercase tracking-wider">Here&apos;s the shortcut</div>
          <h2 className="text-3xl sm:text-4xl font-bold mb-6 leading-tight">
            40 custom-branded holiday posts, built for your business — delivered in a week
          </h2>
          <div className="text-gray-300 space-y-4 text-lg leading-relaxed">
            <p>
              Every graphic is built specifically for your business. Your logo. Your colors. Your fonts. Not a generic template with your name pasted on — actual branded content that looks like it came from a professional agency.
            </p>
            <p>
              You pay once. I deliver in 7 days. You post all year.
            </p>
          </div>
        </div>
      </section>

      {/* ── WHAT'S INCLUDED ──────────────────────────────────────────── */}
      <section className="py-20 px-4 max-w-4xl mx-auto">
        <div className="mb-4 text-amber-500 font-bold text-sm uppercase tracking-wider">What you get</div>
        <h2 className="text-3xl font-bold text-gray-900 mb-10">Everything in the pack</h2>

        <div className="grid sm:grid-cols-2 gap-4 mb-14">
          {[
            {
              icon: "🎨",
              title: "40 custom-branded graphics",
              desc: "Built with your exact logo, colors, and fonts. Every single one.",
            },
            {
              icon: "✍️",
              title: "40 ready-to-post captions",
              desc: "Write-nothing captions for every holiday, included in a PDF guide.",
            },
            {
              icon: "📐",
              title: "3 sizes per holiday",
              desc: "Instagram feed (1:1), Facebook post, and Stories (9:16). All covered.",
            },
            {
              icon: "📁",
              title: "Organized by date",
              desc: "Files are named and sorted so you know exactly what to post and when.",
            },
            {
              icon: "♾️",
              title: "Yours forever",
              desc: "Full commercial license. No recurring fees. Use them year after year.",
            },
            {
              icon: "🔁",
              title: "One revision round",
              desc: "Not happy with something? One round of changes is included.",
            },
          ].map(({ icon, title, desc }) => (
            <div key={title} className="flex gap-4 p-5 border border-gray-100 rounded-2xl bg-slate-50">
              <span className="text-2xl flex-shrink-0">{icon}</span>
              <div>
                <div className="font-bold text-gray-900 mb-1">{title}</div>
                <div className="text-gray-500 text-sm leading-relaxed">{desc}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Holiday list */}
        <h3 className="text-xl font-bold text-gray-900 mb-6">All 40 holidays covered</h3>
        <div className="space-y-8">
          {(["Major", "Business", "Fun"] as const).map((cat) => (
            <div key={cat}>
              <div className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-3">
                {categoryLabel[cat]}
              </div>
              <div className="flex flex-wrap gap-2">
                {grouped[cat]?.map((h) => (
                  <span
                    key={h.name}
                    className={`text-xs font-medium px-3 py-1.5 rounded-full border ${categoryColor[cat]}`}
                  >
                    {h.name}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── HOW IT WORKS ─────────────────────────────────────────────── */}
      <section className="py-20 px-4 bg-slate-50 border-y border-slate-100">
        <div className="max-w-4xl mx-auto">
          <div className="mb-4 text-amber-500 font-bold text-sm uppercase tracking-wider">Simple process</div>
          <h2 className="text-3xl font-bold text-gray-900 mb-10">How it works</h2>
          <div className="grid sm:grid-cols-2 gap-6">
            {steps.map(({ num, title, desc }) => (
              <div key={num} className="bg-white border border-slate-200 rounded-2xl p-6">
                <div className="text-3xl font-black text-amber-400 mb-3">{num}</div>
                <div className="font-bold text-gray-900 text-lg mb-2">{title}</div>
                <div className="text-gray-500 text-sm leading-relaxed">{desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PRICING CTA ──────────────────────────────────────────────── */}
      <section className="py-20 px-4 max-w-2xl mx-auto text-center">
        <div className="bg-gray-950 rounded-3xl p-10 text-white">
          <div className="text-amber-400 font-bold text-sm uppercase tracking-wider mb-4">Pricing</div>
          <div className="text-6xl font-black text-white mb-2">$399</div>
          <div className="text-gray-400 mb-2">One-time payment</div>
          <div className="text-gray-500 text-sm mb-8">
            That&apos;s less than $10 per branded, custom-designed holiday post
          </div>
          <HolidayBuyButton label="Get My Holiday Pack — $399" />
          <div className="mt-4 text-gray-500 text-sm">
            Secure checkout via Stripe · No subscription · 7-day delivery
          </div>
        </div>
      </section>

      {/* ── GUARANTEE ────────────────────────────────────────────────── */}
      <section className="pb-20 px-4 max-w-2xl mx-auto text-center">
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-8">
          <div className="text-3xl mb-3">🤝</div>
          <h3 className="font-bold text-gray-900 text-xl mb-2">Quality guarantee</h3>
          <p className="text-gray-600 leading-relaxed">
            I stand behind my work. One revision round is included with every order. If the quality doesn&apos;t meet expectations, I&apos;ll make it right — no hassle.
          </p>
        </div>
      </section>

      {/* ── FAQ ──────────────────────────────────────────────────────── */}
      <section className="py-20 px-4 bg-slate-50 border-y border-slate-100">
        <div className="max-w-3xl mx-auto">
          <div className="mb-4 text-amber-500 font-bold text-sm uppercase tracking-wider">Got questions?</div>
          <h2 className="text-3xl font-bold text-gray-900 mb-10">Frequently asked</h2>
          <div className="space-y-6">
            {faqs.map(({ q, a }) => (
              <div key={q} className="border-b border-slate-200 pb-6 last:border-none">
                <div className="font-bold text-gray-900 mb-2">{q}</div>
                <div className="text-gray-600 leading-relaxed text-sm">{a}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── UPSELL MENTION ───────────────────────────────────────────── */}
      <section className="py-20 px-4 max-w-3xl mx-auto">
        <div className="bg-white border border-slate-200 rounded-2xl p-8 sm:p-10">
          <div className="text-amber-500 font-bold text-sm uppercase tracking-wider mb-3">After delivery</div>
          <h3 className="text-2xl font-bold text-gray-900 mb-4">
            Want someone to handle the posting too?
          </h3>
          <p className="text-gray-600 leading-relaxed mb-4">
            The Holiday Pack puts the content in your hands. But if you&apos;d rather not think about posting at all — I also offer monthly social media management. I&apos;ll post your content on schedule, engage with your audience, and keep your pages active year-round.
          </p>
          <p className="text-gray-500 text-sm">
            Mention it in your onboarding form after purchase and I&apos;ll include pricing details in my response.
          </p>
        </div>
      </section>

      {/* ── FINAL CTA ────────────────────────────────────────────────── */}
      <section className="py-20 px-4 bg-gray-950 text-white text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Ready to never scramble for a holiday post again?
          </h2>
          <p className="text-gray-400 mb-8 leading-relaxed">
            One payment. 40 branded posts. Delivered in 7 days.
          </p>
          <HolidayBuyButton label="Get My Holiday Pack — $399" />
          <p className="mt-4 text-gray-500 text-sm">
            Questions? Email us before purchasing — we&apos;re happy to help.
          </p>
        </div>
      </section>

    </div>
  );
}
