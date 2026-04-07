import { products } from "@/data/products";
import { ProductCard } from "@/components/product/ProductCard";

export default function Shop() {
  return (
    <div className="bg-stone-50 min-h-screen pt-12 pb-24">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mb-16">
          <h1 className="text-4xl md:text-5xl font-black text-wood-dark tracking-tight mb-6">
            Katalog Produktów
          </h1>
          <p className="text-lg text-zinc-600 leading-relaxed">
            Niezależnie od tego, czy szukasz rozwiązania przyściennego, wolnostojącego czy modułowego – w SANDEY znajdziesz solidne i estetyczne pergole, które odmienią Twoją przestrzeń wokół domu.
          </p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
}
