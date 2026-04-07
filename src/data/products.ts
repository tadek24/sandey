export interface Product {
  id: string;
  slug: string;
  name: string;
  price: number;
  image: string;
  shortDescription: string;
  description: string;
}

export const products: Product[] = [
  {
    id: "p1",
    slug: "pergola-wolnostojaca",
    name: "Pergola Wolnostojąca",
    price: 4900.00,
    image: "/images/pergola-wolnostojaca.jpg",
    shortDescription: "Ekologiczna, trwała i dająca poczucie komfortu. Zestaw z hamakiem, markizą i stalowymi łącznikami.",
    description: "Nasza pergola wolnostojąca to najwyższa jakość wykonania. Stworzona z sezonowanego drewna o wysokiej odporności, zapewniająca niezwykłą trwałość na lata. W zestawie znajdują się solidne, stalowe łączniki montażowe, które gwarantują stabilność całej konstrukcji, a 2 lata gwarancji zapewniają pełne bezpieczeństwo zakupu. Element ekologiczny, doskonale wpisujący się w naturalne otoczenie każdego ogrodu."
  },
  {
    id: "p2",
    slug: "pergole-laczone",
    name: "Pergole Łączone",
    price: 5500.00,
    image: "/images/pergole-laczone.jpg",
    shortDescription: "System modułowy pozwalający na dodawanie kolejnych elementów. Idealny salon na świeżym powietrzu.",
    description: "Innowacyjny system modułowy pergoli łączonych, dzięki któremu w każdej chwili możesz rozbudować swój taras. Konstrukcja bazuje na solidnym, sezonowanym drewnie. Oferuje nieskończenie wiele możliwości konfiguracji - od prostych osłon po skomplikowane zadaszenia. Gwarantowana najwyższa jakość i standardowe 2 lata gwarancji."
  },
  {
    id: "p3",
    slug: "pergola-na-stopach",
    name: "Pergola Na Stopach",
    price: 3500.00,
    image: "/images/pergola-na-stopach.jpg",
    shortDescription: "Konstrukcja montowana na stalowych stopach. Odporna na warunki atmosferyczne.",
    description: "Minimalistyczna, ale wysoce wytrzymała pergola na dedykowanych stalowych stopach. Montaż ułatwiają malowane proszkowo stopy kotwiące, które chronią sezonowane drewno przed wilgocią od spodu. Najwyższa jakość materiałów zapewnia odporność na zmienne warunki atmosferyczne. Idealna do montażu na utwardzonym podłożu. Oferujemy 2 lata gwarancji."
  },
  {
    id: "p4",
    slug: "pergola-przyscienna",
    name: "Pergola Przyścienna",
    price: 2500.00,
    image: "/images/pergola-przyscienna.jpg",
    shortDescription: "Rozwiązanie idealne do połączenia bezpośrednio ze ścianą budynku lub garażu.",
    description: "Pergola przyścienna to doskonały sposób na przedłużenie dachu domu czy garażu. Dzięki niej stworzysz wygodne, osłonięte miejsce do wypoczynku tuz przy wyjściu z salonu. Konstrukcja wspiera się z jednej strony na wytrzymałych, drewnianych krokwiach łączonych profilem ze ścianą nośną. Niezawodna estetyka, najwyższa jakość drewna z certyfikatem, 2 lata pełnej gwarancji producenta."
  }
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find(p => p.slug === slug);
}
