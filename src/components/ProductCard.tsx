import Link from "next/link";
import { Product } from "@/lib/products";

interface Props {
  product: Product;
}

export default function ProductCard({ product }: Props) {
  return (
    <Link
      href={`/shop/${product.id}`}
      className="group bg-white rounded-2xl border border-stone-200 overflow-hidden hover:shadow-lg hover:border-emerald-200 transition-all duration-200 flex flex-col"
    >
      {/* Placeholder preview image */}
      <div className="bg-gradient-to-br from-emerald-50 to-teal-100 h-40 flex items-center justify-center relative overflow-hidden">
        <div className="text-5xl opacity-60 group-hover:scale-110 transition-transform duration-200">
          {getProductEmoji(product.id)}
        </div>
        <div className="absolute top-2 right-2 bg-white text-emerald-700 font-bold text-sm px-2 py-0.5 rounded-full border border-emerald-200">
          $10
        </div>
        {product.featured && (
          <div className="absolute top-2 left-2 bg-amber-400 text-amber-900 font-bold text-xs px-2 py-0.5 rounded-full">
            ⭐ Popular
          </div>
        )}
      </div>

      <div className="p-4 flex flex-col flex-1">
        <h3 className="font-bold text-stone-900 group-hover:text-emerald-700 transition-colors leading-tight mb-1">
          {product.name}
        </h3>
        <p className="text-stone-500 text-sm leading-relaxed flex-1">
          {product.tagline}
        </p>
        <div className="mt-3 flex items-center justify-between">
          <span className="text-xs text-stone-400">{product.playerCount}</span>
          <span className="text-emerald-600 font-semibold text-sm group-hover:underline">
            View →
          </span>
        </div>
      </div>
    </Link>
  );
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
