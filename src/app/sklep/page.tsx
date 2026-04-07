"use client";

import { useState } from "react";
import { products, Category } from "@/data/products";
import { ProductCard } from "@/components/product/ProductCard";
import { Button } from "@/components/ui/Button";

export default function Shop() {
  const [filter, setFilter] = useState<Category | 'wszystkie'>('wszystkie');

  const filteredProducts = products.filter(
    (product) => filter === 'wszystkie' || product.category === filter
  );

  return (
    <div className="bg-stone-50 min-h-screen pt-12 pb-24">
      <div className="container mx-auto px-4">
        
        {/* Nagłówek Sklepu - SEO */}
        <header className="max-w-3xl mb-12">
          <h1 className="text-4xl md:text-5xl font-black text-wood-dark tracking-tight mb-6">
            Katalog: Pergole i Balustrady
          </h1>
          <p className="text-lg text-zinc-600 leading-relaxed">
            Wybierz mistrzowskie rozwiązania z wyselekcjonowanego na wymiar certyfikowanego drewna lub pancernej stali. Nasze certyfikowane <strong>balustrady stalowe i szklane</strong> zabezpieczą dom z unikalnym urokiem, a modułowe systemy wzniosą komfort spędzania czasu na tarasie dając cień każdemu fragmentowi ogrodu.
          </p>
        </header>
        
        {/* Filtrowanie */}
        <section className="mb-10 flex flex-wrap gap-4 items-center border-b border-stone-200 pb-6">
          <h2 className="text-lg font-bold text-wood mr-2">Filtruj asortyment:</h2>
          <Button 
            variant={filter === 'wszystkie' ? 'default' : 'outline'} 
            onClick={() => setFilter('wszystkie')}
            className="rounded-full"
          >
            Wszystkie
          </Button>
          <Button 
            variant={filter === 'pergole' ? 'default' : 'outline'} 
            onClick={() => setFilter('pergole')}
            className="rounded-full"
          >
            Drewniane Pergole
          </Button>
          <Button 
            variant={filter === 'balustrady' ? 'default' : 'outline'} 
            onClick={() => setFilter('balustrady')}
            className="rounded-full"
          >
            Nowoczesne Balustrady
          </Button>
        </section>

        {/* Listing asortymentu */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {filteredProducts.map((product) => (
            <article key={product.id}>
              <ProductCard product={product} />
            </article>
          ))}
        </section>

      </div>
    </div>
  );
}
