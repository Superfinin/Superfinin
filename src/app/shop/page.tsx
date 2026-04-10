import { products } from "@/lib/products";
import ProductCard from "@/components/ProductCard";

export const metadata = {
  title: "Shop All Games — Shower Prints Co.",
  description:
    "Browse all 15 gender-neutral baby shower game printables. $10 each, instant download.",
};

export default function ShopPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-10 text-center">
        <h1 className="text-4xl font-bold text-stone-900 mb-3">
          All Baby Shower Games
        </h1>
        <p className="text-stone-500 text-lg max-w-xl mx-auto">
          15 unique gender-neutral games. All $10. Download instantly, print
          anywhere. 48-hour access window.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
