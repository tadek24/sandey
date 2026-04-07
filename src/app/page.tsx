import { products } from "@/data/products";
import { ProductCard } from "@/components/product/ProductCard";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import Image from "next/image";

export default function Home() {
  const featuredProducts = products.slice(0, 3); // top 3

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative min-h-[85vh] flex items-center bg-stone-900 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image 
            src="/images/pergola-wolnostojaca.jpg" 
            alt="Pergola w ogrodzie" 
            fill 
            className="object-cover opacity-50"
            priority
          />
        </div>
        <div className="container relative z-10 mx-auto px-4">
          <div className="max-w-3xl">
            <h1 className="text-5xl md:text-7xl font-extrabold text-white tracking-tight mb-8 leading-tight">
              SANDEY – Modułowe pergole. <br className="hidden md:block" />
              <span className="text-accent relative inline-block">
                Nieskończenie wiele możliwości.
                <div className="absolute -bottom-2 left-0 w-full h-1 bg-accent/40 rounded-full" />
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-sand-dark mb-10 max-w-2xl font-medium leading-relaxed">
              Zaprojektuj swój idealny salon na świeżym powietrzu. Trwałe, drewniane konstrukcje gotowe na każde warunki atmosferyczne.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/sklep">
                <Button size="lg" className="w-full sm:w-auto h-14 px-10 text-lg rounded-full">
                  Zobacz kolekcję
                </Button>
              </Link>
              <Link href="#featured">
                <Button variant="outline" size="lg" className="w-full sm:w-auto text-white border-white hover:bg-white/10 hover:text-white h-14 px-10 text-lg rounded-full">
                  Bestsellery
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section id="featured" className="py-24 bg-stone-50">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div>
              <h2 className="text-4xl font-black text-wood-dark tracking-tight mb-4">Wyróżnione Pergole</h2>
              <p className="text-lg text-zinc-500 max-w-xl">
                Poznaj najczęściej wybierane konfiguracje. Wszystkie moduły wykonane z najwyższej klasy, sezonowanego drewna konstrukcyjnego.
              </p>
            </div>
            <Link href="/sklep">
              <Button variant="ghost" className="text-wood hover:text-wood-dark hover:bg-stone-200">
                Wszystkie modele &rarr;
              </Button>
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Quality Section */}
      <section className="py-24 bg-sand text-wood-dark">
        <div className="container mx-auto px-4 text-center max-w-4xl">
          <h2 className="text-3xl md:text-5xl font-bold mb-8">Polska Jakość. Sezonowane Drewno.</h2>
          <p className="text-xl text-zinc-700 leading-relaxed max-w-3xl mx-auto mb-10">
            W SANDEY nie idziemy na kompromisy. Każda pergola przed opuszczeniem naszej stolarni przechodzi rygorystyczne testy jakościowe. Stosujemy tylko wyselekcjonowane i certyfikowane drewno, które zapewnia wieloletnią odporność.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 border-t border-wood/20 pt-10">
            <div>
              <div className="text-4xl font-black text-accent mb-2">2 Lata</div>
              <div className="font-semibold text-lg text-wood">Pełnej Gwarancji</div>
            </div>
            <div>
              <div className="text-4xl font-black text-accent mb-2">100%</div>
              <div className="font-semibold text-lg text-wood">Sezonowane Drewno</div>
            </div>
            <div>
              <div className="text-4xl font-black text-accent mb-2">Moduły</div>
              <div className="font-semibold text-lg text-wood">Łatwy Montaż</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
