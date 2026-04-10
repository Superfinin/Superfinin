import Link from "next/link";
import { getFeaturedProducts, products } from "@/lib/products";
import ProductCard from "@/components/ProductCard";

export default function HomePage() {
  const featured = getFeaturedProducts();

  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-emerald-50 via-teal-50 to-stone-100 py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-800 text-sm font-medium px-3 py-1 rounded-full mb-6">
            <span>✨</span>
            <span>100% gender-neutral designs</span>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-stone-900 leading-tight mb-6">
            Baby Shower Games{" "}
            <span className="text-emerald-600">Everyone Will Love</span>
          </h1>
          <p className="text-xl text-stone-600 max-w-2xl mx-auto mb-8 leading-relaxed">
            Beautiful, print-at-home baby shower games that work for any theme.
            No pink. No blue. Just fun. <strong>$10 each</strong> — buy, print,
            and play in minutes.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/shop"
              className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-8 py-4 rounded-xl text-lg transition-colors shadow-lg shadow-emerald-200"
            >
              Shop All 15 Games →
            </Link>
            <Link
              href="/how-it-works"
              className="bg-white hover:bg-stone-50 text-stone-700 font-semibold px-8 py-4 rounded-xl text-lg transition-colors border border-stone-200"
            >
              How It Works
            </Link>
          </div>
        </div>
      </section>

      {/* How it works strip */}
      <section className="bg-white border-y border-stone-200 py-10 px-4">
        <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
          {[
            {
              icon: "🛒",
              step: "1. Choose & Buy",
              desc: "Pick your game, pay securely via Stripe.",
            },
            {
              icon: "📥",
              step: "2. Instant Download",
              desc: "Get your PDF download link immediately by email.",
            },
            {
              icon: "🖨️",
              step: "3. Print & Play",
              desc: "Print at home or at any print shop. That's it!",
            },
          ].map(({ icon, step, desc }) => (
            <div key={step} className="flex flex-col items-center gap-2">
              <span className="text-3xl">{icon}</span>
              <h3 className="font-bold text-stone-900">{step}</h3>
              <p className="text-stone-500 text-sm">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured products */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl font-bold text-stone-900">
              Customer Favourites
            </h2>
            <p className="text-stone-500 mt-1">
              Our most popular games — trusted by thousands of showers
            </p>
          </div>
          <Link
            href="/shop"
            className="hidden sm:inline-flex text-emerald-600 font-semibold hover:text-emerald-700"
          >
            View all {products.length} →
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
        <div className="mt-8 text-center sm:hidden">
          <Link
            href="/shop"
            className="text-emerald-600 font-semibold hover:text-emerald-700"
          >
            View all {products.length} games →
          </Link>
        </div>
      </section>

      {/* Trust badges */}
      <section className="bg-stone-100 py-12 px-4">
        <div className="max-w-4xl mx-auto grid grid-cols-2 sm:grid-cols-4 gap-6 text-center">
          {[
            { icon: "🔒", label: "Secure Checkout", sub: "Powered by Stripe" },
            { icon: "⚡", label: "Instant Delivery", sub: "Email in seconds" },
            { icon: "🖨️", label: "Print Anywhere", sub: "Works at any shop" },
            {
              icon: "🌿",
              label: "Gender Neutral",
              sub: "No pink or blue required",
            },
          ].map(({ icon, label, sub }) => (
            <div key={label} className="flex flex-col items-center gap-1">
              <span className="text-2xl">{icon}</span>
              <div className="font-semibold text-stone-800 text-sm">{label}</div>
              <div className="text-stone-500 text-xs">{sub}</div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-4 text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-3xl font-bold text-stone-900 mb-4">
            Ready to make the shower unforgettable?
          </h2>
          <p className="text-stone-600 mb-8">
            15 unique games. All gender-neutral. All $10. Download in seconds,
            print in minutes.
          </p>
          <Link
            href="/shop"
            className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-10 py-4 rounded-xl text-lg transition-colors shadow-lg shadow-emerald-200"
          >
            Browse All Games →
          </Link>
        </div>
      </section>
    </>
  );
}
