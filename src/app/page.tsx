import { products } from "@/data/products";
import { ProductCard } from "@/components/product/ProductCard";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import Image from "next/image";

export default function Home() {
  const featuredProducts = products.slice(0, 4); // top 4 for bestsellers

  return (
    <>
      <div className="flex flex-col">
        {/* Hero Section */}
        <header className="relative min-h-[85vh] flex items-center bg-stone-900 overflow-hidden">
          <div className="absolute inset-0 z-0">
            <Image 
              src="/images/hero-pergola-ogrodowa.jpg" 
              alt="Pergola ogrodowa z drewna w nowczesnym stylu na wymiar" 
              fill 
              className="object-cover opacity-50"
              priority
            />
          </div>
          <div className="container relative z-10 mx-auto px-4">
            <div className="max-w-3xl">
              <h1 className="text-5xl md:text-7xl font-extrabold text-white tracking-tight mb-8 leading-tight">
                Producent Drewnianych Pergoli Ogrodowych i Nowoczesnych Balustrad
              </h1>
              <p className="text-xl md:text-2xl text-sand-dark mb-10 max-w-2xl font-medium leading-relaxed">
                Zaprojektuj swój idealny salon na świeżym powietrzu. Nasze zadaszenia tarasu i stalowe balustrady gwarantują prestiż na lata.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/sklep">
                  <Button size="lg" className="w-full sm:w-auto h-14 px-10 text-lg rounded-full" aria-label="Idź do sklepu">
                    Przejdź do konfiguracji &rarr;
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </header>

        {/* Kategorie / Visual Breakdown */}
        <section className="py-12 bg-white border-b border-stone-200">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <Link href="/sklep?category=pergole" className="group relative h-48 md:h-64 rounded-2xl overflow-hidden bg-wood block shadow-md">
                 <Image src="/images/pergola-wolnostojaca.jpg" alt="Zadaszenie tarasu - kategoria pergole" fill className="object-cover opacity-50 group-hover:scale-105 transition-transform duration-500" />
                 <div className="absolute inset-0 flex items-center justify-center p-6 text-center">
                   <h2 className="text-3xl font-bold text-white uppercase tracking-wider drop-shadow-md">Modułowe Pergole</h2>
                 </div>
              </Link>
              <Link href="/sklep?category=balustrady" className="group relative h-48 md:h-64 rounded-2xl overflow-hidden bg-zinc-800 block shadow-md">
                 <Image src="/images/balustrada-szklana.jpg" alt="Szklane balustrady wysokiej jakości" fill className="object-cover opacity-60 group-hover:scale-105 transition-transform duration-500" />
                 <div className="absolute inset-0 flex items-center justify-center p-6 text-center">
                   <h2 className="text-3xl font-bold text-white uppercase tracking-wider drop-shadow-md">Nowoczesne Balustrady</h2>
                 </div>
              </Link>
            </div>
          </div>
        </section>

        {/* O Nas - Rozbudowany Blok SEO */}
        <section className="py-24 bg-stone-50">
          <div className="container mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl">
                <Image 
                  src="/images/o-nas-drewniane-pergole.jpg" 
                  alt="Zespół SANDEY montujący wytrzymałe pergole ogrodowe i zadaszenie tarasu z certyfikowanego drewna"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
            <div>
              <h2 className="text-4xl font-black text-wood-dark tracking-tight mb-8">Polska jakość produkcji rzemieślniczej</h2>
              <article className="prose prose-lg text-zinc-600 prose-headings:text-wood-dark">
                <p>
                  Marka <strong>SANDEY</strong> od lat dostarcza najwyższej klasy rozwiązania, które wzbogacają przestrzeń wokół domu. Każda zbudowana przez nas <strong>pergola drewniana</strong> staje się solidnym i estetycznym sercem ogrodu. Wykorzystujemy rygorystycznie selekcjonowane, odpowiednio impregnowane i sezonowane drewno, które zapewnia wytrzymałość w ekstremalnych warunkach pogodowych.
                </p>
                <p>
                  Dzięki innowacyjnemu podejściu, nasze <strong>modułowe pergole</strong> pozwalają na swobodną rekonfigurację oraz błyskawiczną adaptację do każdej wielkości posesji. Perfekcyjnie zaprojektowane zadaszenie tarasu ochroni Twoją rodzinę przed deszczem czy nadmiernym słońcem, jednocześnie będąc piękną ozdobą elewacji zewnętrznej. Jesteśmy również odpowiedzią na zapotrzebowanie klientów chcących zabezpieczyć strefy przydomowe. Naszą ofertę rozszerzyliśmy o wykonane z chirurgiczną precyzją <strong>balustrady szklane</strong> oraz <strong>balustrady stalowe na wymiar</strong>.
                </p>
                <p>
                  Oferujemy kompleksowe wsparcie - od doboru właściwych połączeń montażowych po opiekę gwarancyjną. Niezależnie czy decydujesz się na konstrukcje przyścienną, czy na nowatorskie balustrady loftowe, z SANDEY stworzysz przestrzeń na miarę prestiżowego salonu we własnym ogrodzie.
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* Featured Products */}
        <section className="py-24 bg-white">
          <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
              <div>
                <h2 className="text-4xl font-black text-wood-dark tracking-tight mb-4">Nasi Bestsellerzy</h2>
                <p className="text-lg text-zinc-500 max-w-xl">
                  Najpopularniejsze konstrukcje z naszego katalogu. Wyznaczające trendy gotowe systemy tarasowe.
                </p>
              </div>
              <Link href="/sklep">
                <Button variant="ghost" className="text-wood hover:text-wood-dark hover:bg-stone-200">
                  Przejdź do asortymentu &rarr;
                </Button>
              </Link>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {featuredProducts.map((product) => (
                <article key={product.id}>
                  <ProductCard product={product} />
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Poradnik i Dodatkowe SEO */}
        <section className="py-16 bg-stone-100 border-t border-stone-200">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center mb-12">
              <h2 className="text-3xl font-bold text-wood-dark mb-4">Zadaszenie tarasu a modułowa pergola – co wybrać?</h2>
              <p className="text-zinc-600 mb-8 leading-relaxed">
                Decyzja o wzniesieniu całorocznej zabudowy tarasowej wymaga odpowiedniego podejścia do surowców i konstrukcji technicznej. 
                Tradycyjne zadaszenie tarasu świetnie sprawdza się w mocnym przywiązaniu do elewacji budynku, zabezpieczając przed gwałtownym deszczem. Nowoczesna architektura stawia jednak na swobodę. Wykorzystując <strong>modułowe pergole</strong> na stopach kotwiących, zdobywasz nieograniczone możliwości zmiany gabarytu i niezależność strukturalną. Dopełnieniem takiej instalacji są <strong>balustrady szklane</strong>, chroniące domowników przed wiatrem i jednocześnie gwarantujące pełny widok na zieleń ogrodu bez zaburzania designu nieruchomości. Jeżeli cenisz wyśrubowaną surowość formy – <strong>balustrady stalowe na wymiar</strong> zapewnią niebywały styl industrialny z bezkonkurencyjną ochroną korozyjną.
              </p>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
