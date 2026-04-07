"use client";

import Image from "next/image";
import Link from "next/link";
import { Product } from "@/data/products";
import { Button } from "@/components/ui/Button";
import { useCartStore } from "@/store/cartStore";
import { ShoppingCart } from "lucide-react";

export function ProductCard({ product }: { product: Product }) {
  const addItem = useCartStore((state) => state.addItem);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault(); // Prevent Navigation if clicked within link area
    addItem(product, 1);
  };

  return (
    <Link href={`/sklep/${product.slug}`} className="group block">
      <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-stone-100 flex flex-col h-full">
        <div className="relative aspect-[4/3] w-full overflow-hidden">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
          />
        </div>
        <div className="p-6 flex flex-col flex-1">
          <div className="flex items-start justify-between mb-2">
            <h3 className="text-xl font-bold text-wood-dark group-hover:text-wood transition-colors">
              {product.name}
            </h3>
          </div>
          <p className="text-zinc-500 text-sm mb-6 line-clamp-2 leading-relaxed">
            {product.shortDescription}
          </p>
          <div className="mt-auto flex items-center justify-between">
            <span className="text-2xl font-black text-wood">
              {new Intl.NumberFormat('pl-PL', { style: 'currency', currency: 'PLN' }).format(product.price)}
            </span>
            <Button size="icon" onClick={handleAddToCart} variant="secondary" className="rounded-full shadow-lg">
              <ShoppingCart className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>
    </Link>
  );
}
