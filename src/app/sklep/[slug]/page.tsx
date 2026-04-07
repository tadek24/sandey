import { products, getProductBySlug } from "@/data/products";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Metadata, ResolvingMetadata } from "next";
import { ShieldCheck, CheckCircle2 } from "lucide-react";
import AddToCartButton from "./AddToCartButton";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata(
  props: ProductPageProps,
  parent: ResolvingMetadata
): Promise<Metadata> {
  const params = await props.params;
  const product = getProductBySlug(params.slug);
  
  if (!product) return { title: "Nie znaleziono produktu" };

  return {
    title: `${product.name} | SANDEY - Zadaszenie i Konstrukcje Sklep`,
    description: `${product.shortDescription} Kup wymarzone wyposażenie do ogrodu, cena od ${product.price} zł. Sandey to pewny producent.`,
    openGraph: {
      title: product.name,
      description: product.shortDescription,
      images: [product.image],
    },
  };
}

export default async function ProductPage(props: ProductPageProps) {
  const params = await props.params;
  const product = getProductBySlug(params.slug);

  if (!product) {
    notFound();
  }

  return (
    <article className="bg-white min-h-screen py-16">
      <div className="container mx-auto px-4">
        
        {/* Breadcrumbs */}
        <nav className="text-sm text-zinc-500 mb-8 font-medium" aria-label="Okruszki nawigacji">
          <ol className="flex items-center gap-2">
            <li><Link href="/" className="hover:text-wood-dark">Home</Link></li>
            <li>&rsaquo;</li>
            <li><Link href="/sklep" className="hover:text-wood-dark">Sklep</Link></li>
            <li>&rsaquo;</li>
            <li className="text-wood-dark" aria-current="page">{product.name}</li>
          </ol>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Product Image */}
          <div className="relative aspect-[4/3] lg:aspect-square w-full rounded-3xl overflow-hidden bg-stone-100 shadow-sm border border-stone-100">
            <Image
              src={product.image}
              alt={`Wysokiej rozdzielczości wizualizacja: ${product.name}`}
              fill
              className="object-cover"
              priority
            />
          </div>

          {/* Product Info */}
          <section className="flex flex-col justify-center">
            <header className="mb-8">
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
                <span className="text-sm text-zinc-400 font-medium mb-1">
                  brutto z VAT {product.category === 'balustrady' ? "(cena za " + product.unit + ")" : ""}
                </span>
              </div>
            </header>

            {/* Klientowy komponent wezwania do akcji */}
            <div className="mb-12 border-b border-stone-200 pb-12">
               <AddToCartButton product={product} />
            </div>

            <section className="border-t border-stone-200 pt-10">
              <h2 className="text-2xl font-bold text-wood-dark mb-6">Pełna Specyfikacja Techniczna</h2>
              <div className="text-zinc-600 leading-relaxed mb-8 text-lg">
                {product.description}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 bg-stone-50 p-6 rounded-2xl border border-stone-100">
                <div className="flex items-start gap-3">
                  <ShieldCheck className="w-6 h-6 text-accent shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-bold text-wood-dark text-base">Gwarancja i bezpieczeństwo</h3>
                    <p className="text-sm text-zinc-500">Zapewniamy wsparcie posprzedażowe podlegające surowej ocenie inżynieryjnej.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-accent shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-bold text-wood-dark text-base">Gatunek Premium</h3>
                    <p className="text-sm text-zinc-500">Tylko certyfikowane stopy i precyzyjnie hartowane tafle.</p>
                  </div>
                </div>
              </div>
            </section>
          </section>
        </div>
      </div>
    </article>
  );
}
