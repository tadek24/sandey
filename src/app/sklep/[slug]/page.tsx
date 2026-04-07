"use client";

import { products, getProductBySlug } from "@/data/products";
import { notFound } from "next/navigation";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { useCartStore } from "@/store/cartStore";
import { ShoppingCart, ShieldCheck, CheckCircle2 } from "lucide-react";
import { use } from "react";
import Link from "next/link";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export default function ProductPage(props: ProductPageProps) {
  const params = use(props.params);
  const product = getProductBySlug(params.slug);
  const addItem = useCartStore((state) => state.addItem);

  if (!product) {
    notFound();
  }

  return (
    <div className="bg-white min-h-screen py-16">
      <div className="container mx-auto px-4">
        
        {/* Breadcrumbs */}
        <nav className="text-sm text-zinc-500 mb-8 font-medium">
          <ol className="flex items-center gap-2">
            <li><Link href="/" className="hover:text-wood-dark">Home</Link></li>
            <li>&rsaquo;</li>
            <li><Link href="/sklep" className="hover:text-wood-dark">Sklep</Link></li>
            <li>&rsaquo;</li>
            <li className="text-wood-dark">{product.name}</li>
          </ol>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Product Image */}
          <div className="relative aspect-[4/3] lg:aspect-square w-full rounded-3xl overflow-hidden bg-stone-100 shadow-sm border border-stone-100">
            <Image
              src={product.image}
              alt={product.name}
              fill
              className="object-cover"
              priority
            />
          </div>

          {/* Product Info */}
          <div className="flex flex-col justify-center">
            <div className="mb-8">
              <h1 className="text-4xl md:text-5xl font-black text-wood-dark tracking-tight mb-4">
                {product.name}
              </h1>
              <p className="text-xl text-zinc-600 mb-6 font-medium">
                {product.shortDescription}
              </p>
              
              <div className="flex items-end gap-3 mb-8">
                <span className="text-4xl font-extrabold text-wood">
                  {new Intl.NumberFormat('pl-PL', { style: 'currency', currency: 'PLN' }).format(product.price)}
                </span>
                <span className="text-sm text-zinc-400 font-medium mb-1">brutto z VAT</span>
              </div>
            </div>

            <Button size="lg" className="h-16 text-xl rounded-2xl shadow-xl shadow-wood/20 mb-12 hover:-translate-y-1 transition-transform" onClick={() => addItem(product, 1)}>
              <ShoppingCart className="w-6 h-6 mr-3" />
              Dodaj do koszyka
            </Button>

            <div className="border-t border-stone-200 pt-10">
              <h3 className="text-2xl font-bold text-wood-dark mb-6">Opis produktu</h3>
              <p className="text-zinc-600 leading-relaxed mb-8 text-lg">
                {product.description}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 bg-stone-50 p-6 rounded-2xl border border-stone-100">
                <div className="flex items-start gap-3">
                  <ShieldCheck className="w-6 h-6 text-accent shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-wood-dark">2 lata gwarancji</h4>
                    <p className="text-sm text-zinc-500">Zapewniamy pełne wsparcie po zakupie.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-accent shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-wood-dark">Najwyższa jakość</h4>
                    <p className="text-sm text-zinc-500">Sezonowane drewno konstrukcyjne premium.</p>
                  </div>
                </div>
              </div>
            </div>
            
          </div>
        </div>
      </div>
    </div>
  );
}
