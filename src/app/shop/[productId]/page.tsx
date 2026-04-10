import { notFound } from "next/navigation";
import { getProductById, products } from "@/lib/products";
import BuyButton from "@/components/BuyButton";
import Link from "next/link";

interface Props {
  params: Promise<{ productId: string }>;
}

export async function generateStaticParams() {
  return products.map((p) => ({ productId: p.id }));
}

export async function generateMetadata({ params }: Props) {
  const { productId } = await params;
  const product = getProductById(productId);
  if (!product) return {};
  return {
    title: `${product.name} — Shower Prints Co.`,
    description: product.description,
  };
}

function getProductEmoji(id: string): string {
  const map: Record<string, string> = {
    "baby-bingo-woodland": "🦔",
    "baby-bingo-celestial": "🌙",
    "guess-baby-food": "🥣",
    "word-scramble": "🔤",
    "price-is-right": "💰",
    "nursery-rhyme-quiz": "📖",
    "baby-trivia-cards": "🎴",
    "diaper-raffle-tickets": "🎟️",
    "mad-libs": "😂",
    "emoji-pictionary": "😀",
    "dont-say-baby": "📎",
    "baby-predictions": "🔮",
    "wishes-for-baby": "💌",
    "how-big-is-belly": "📏",
    "baby-name-tags": "🐱",
  };
  return map[id] ?? "🎉";
}

export default async function ProductPage({ params }: Props) {
  const { productId } = await params;
  const product = getProductById(productId);
  if (!product) notFound();

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Link
        href="/shop"
        className="text-stone-500 hover:text-stone-700 text-sm mb-8 inline-flex items-center gap-1"
      >
        ← Back to all games
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-4">
        {/* Preview panel */}
        <div>
          <div className="bg-gradient-to-br from-emerald-50 to-teal-100 rounded-2xl h-80 flex items-center justify-center border border-emerald-100">
            <span className="text-8xl">{getProductEmoji(product.id)}</span>
          </div>

          <div className="mt-4 grid grid-cols-3 gap-3 text-sm">
            <div className="bg-stone-100 rounded-xl p-3 text-center">
              <div className="font-semibold text-stone-900">
                {product.pageCount}
              </div>
              <div className="text-stone-500 text-xs">pages</div>
            </div>
            <div className="bg-stone-100 rounded-xl p-3 text-center">
              <div className="font-semibold text-stone-900 text-xs leading-tight">
                {product.printSize}
              </div>
              <div className="text-stone-500 text-xs">print size</div>
            </div>
            <div className="bg-stone-100 rounded-xl p-3 text-center">
              <div className="font-semibold text-stone-900 text-xs leading-tight">
                {product.playerCount}
              </div>
              <div className="text-stone-500 text-xs">players</div>
            </div>
          </div>
        </div>

        {/* Product info & buy */}
        <div className="flex flex-col">
          <div className="flex flex-wrap gap-2 mb-3">
            {product.tags.map((tag) => (
              <span
                key={tag}
                className="bg-emerald-100 text-emerald-800 text-xs font-medium px-2 py-0.5 rounded-full"
              >
                {tag}
              </span>
            ))}
          </div>

          <h1 className="text-3xl font-bold text-stone-900 mb-2">
            {product.name}
          </h1>
          <p className="text-stone-500 text-base mb-6">{product.tagline}</p>

          <p className="text-stone-700 leading-relaxed mb-8">
            {product.description}
          </p>

          <div className="bg-stone-50 border border-stone-200 rounded-2xl p-6 mb-6">
            <div className="flex items-center justify-between mb-4">
              <span className="text-3xl font-bold text-stone-900">$10.00</span>
              <span className="text-sm text-stone-500 bg-amber-100 text-amber-800 px-2 py-1 rounded-lg font-medium">
                ⏱ 48-hr download access
              </span>
            </div>

            <BuyButton productId={product.id} productName={product.name} />

            <ul className="mt-4 space-y-1.5 text-sm text-stone-600">
              <li className="flex items-center gap-2">
                <span className="text-emerald-500">✓</span> Instant download
                link delivered by email
              </li>
              <li className="flex items-center gap-2">
                <span className="text-emerald-500">✓</span> High-resolution PDF,
                ready to print
              </li>
              <li className="flex items-center gap-2">
                <span className="text-emerald-500">✓</span> Print at home or any
                print shop
              </li>
              <li className="flex items-center gap-2">
                <span className="text-emerald-500">✓</span> Secure checkout via
                Stripe
              </li>
              <li className="flex items-center gap-2">
                <span className="text-amber-500">⏱</span> Download link expires
                48 hours after purchase
              </li>
            </ul>
          </div>

          <p className="text-xs text-stone-400 text-center">
            All sales on digital goods are final. Questions?{" "}
            <a
              href="mailto:hello@showerprintsc.co"
              className="underline hover:text-stone-600"
            >
              hello@showerprintsc.co
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
