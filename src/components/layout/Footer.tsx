import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-wood-dark text-sand pt-16 pb-8 mt-auto px-4">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-2">
            <Link href="/" className="text-3xl font-bold tracking-tighter text-white mb-4 block">
              SANDEY.
            </Link>
            <p className="text-sand-dark max-w-md mb-6">
              Producent najwyższej jakości modułowych pergoli drewnianych. Transformujemy ogrody i tarasy w eleganckie, całoroczne salony na świeżym powietrzu.
            </p>
            <div className="flex gap-4">
              <a href="#" className="flex items-center justify-center w-10 h-10 bg-wood rounded-full hover:bg-accent transition-colors text-white font-bold text-sm">
                FB
              </a>
              <a href="#" className="flex items-center justify-center w-10 h-10 bg-wood rounded-full hover:bg-accent transition-colors text-white font-bold text-sm">
                IG
              </a>
              <a href="#" className="flex items-center justify-center w-10 h-10 bg-wood rounded-full hover:bg-accent transition-colors text-white font-bold text-sm">
                X
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold text-white mb-4">Szybkie linki</h4>
            <ul className="space-y-3">
              <li>
                <Link href="/sklep" className="text-sand-dark hover:text-accent transition-colors">
                  Sklep
                </Link>
              </li>
              <li>
                <Link href="/#o-nas" className="text-sand-dark hover:text-accent transition-colors">
                  O nas
                </Link>
              </li>
              <li>
                <Link href="/#realizacje" className="text-sand-dark hover:text-accent transition-colors">
                  Realizacje
                </Link>
              </li>
              <li>
                <Link href="/#kontakt" className="text-sand-dark hover:text-accent transition-colors">
                  Kontakt
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold text-white mb-4">Kontakt</h4>
            <ul className="space-y-3 text-sand-dark">
              <li>ul. Drewniana 12, 00-001 Warszawa</li>
              <li>+48 123 456 789</li>
              <li>kontakt@sandey.pl</li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-wood text-center text-sm text-sand-dark">
          <p>&copy; {new Date().getFullYear()} SANDEY. Wszelkie prawa zastrzeżone.</p>
        </div>
      </div>
    </footer>
  );
}
