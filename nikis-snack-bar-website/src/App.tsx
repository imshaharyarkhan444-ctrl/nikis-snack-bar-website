import { useState, useEffect, useRef } from "react";

// ─── Types ────────────────────────────────────────────────────────────────────
interface MenuItem {
  name: string;
  nameDE?: string;
  description: string;
  price: string;
  badge?: string;
}

interface MenuCategory {
  id: string;
  label: string;
  emoji: string;
  items: MenuItem[];
}

interface Review {
  name: string;
  rating: number;
  text: string;
  date: string;
  initials: string;
}

// ─── Data ─────────────────────────────────────────────────────────────────────
const menuCategories: MenuCategory[] = [
  {
    id: "specials",
    label: "Spezialitäten",
    emoji: "🔥",
    items: [
      {
        name: "Gefüllte Pljeskavica",
        nameDE: "mit Fladenbrot",
        description: "Rindfleisch, Käse, Speck – gefüllt & saftig gegrillt",
        price: "14,80 €",
        badge: "Highlight",
      },
      {
        name: "Cevapcici groß",
        nameDE: "mit Fladenbrot",
        description: "Rindfleisch, 8 Stück – handgemacht & würzig",
        price: "12,30 €",
        badge: "Bestseller",
      },
      {
        name: "Cevapcici klein",
        nameDE: "mit Fladenbrot",
        description: "Rindfleisch, 5 Stück – perfekt für einen Snack",
        price: "9,30 €",
      },
      {
        name: "Hamburger",
        description: "Rindfleisch, Käse, Salat, Sauce",
        price: "9,50 €",
      },
      {
        name: "Bosna groß",
        description: "Bratwurst im Baguette mit Zwiebeln & Senf",
        price: "6,60 €",
      },
      {
        name: "Bosna klein",
        description: "Kleine Bratwurst im Baguette",
        price: "6,10 €",
      },
    ],
  },
  {
    id: "pizza",
    label: "Pizza",
    emoji: "🍕",
    items: [
      {
        name: "Pizza Salami",
        description: "Tomatensoße, Käse, Salami",
        price: "10,70 €",
      },
      {
        name: "Pizza Schinken",
        description: "Tomatensoße, Käse, Schinken, Pfefferoni",
        price: "10,70 €",
      },
      {
        name: "Pizza Margherita",
        description: "Tomatensoße, Käse – klassisch & einfach",
        price: "9,00 €",
      },
    ],
  },
  {
    id: "wurste",
    label: "Würste & Mehr",
    emoji: "🌭",
    items: [
      {
        name: "Bratwurst mit Sauerkraut",
        description: "Klassische österreichische Bratwurst",
        price: "7,80 €",
      },
      {
        name: "Frankfurter mit Gebäck",
        description: "Klassisch & beliebt",
        price: "6,20 €",
      },
      {
        name: "Debreziner mit Gebäck",
        description: "Würzig & pikant",
        price: "6,20 €",
      },
      {
        name: "Käsekrainer mit Gebäck",
        description: "Mit Käsefüllung – ein Genuss",
        price: "6,20 €",
      },
      {
        name: "Scharfe Wurst mit Gebäck",
        description: "Für Liebhaber von Schärfe",
        price: "6,20 €",
      },
    ],
  },
  {
    id: "mains",
    label: "Hauptspeisen",
    emoji: "🍽️",
    items: [
      {
        name: "Schnitzel mit Pommes",
        description: "Schwein oder Pute – knusprig & goldbraun",
        price: "8,00 €",
      },
      {
        name: "Chicken Nuggets mit Pommes",
        description: "6 Stück – saftig & knusprig",
        price: "7,00 €",
      },
      {
        name: "Niki's Grillplatte",
        nameDE: "für 4 Personen",
        description: "Cevapcici, Pljeskavica, Schnitzel, Würste, Gegrilltes Gemüse",
        price: "65,00 €",
        badge: "Für die Gruppe",
      },
    ],
  },
  {
    id: "beilagen",
    label: "Beilagen & Extras",
    emoji: "🥗",
    items: [
      { name: "Kartoffelsalat", description: "Hausgemacht", price: "3,00 €" },
      { name: "Krautsalat", description: "Frisch zubereitet", price: "3,00 €" },
      { name: "Portion Pommes", description: "Knusprig frittiert", price: "4,00 €" },
      { name: "Gebäck", description: "Frisches Brot", price: "1,20 €" },
      {
        name: "Ketchup / Mayo / Senf",
        description: "Saucen nach Wahl",
        price: "0,50 €",
      },
    ],
  },
];

const drinks = {
  nonAlco: [
    { name: "Wasser still/prickelnd", size: "0,5l", price: "3,00 €" },
    { name: "Cola / Fanta / Sprite", size: "0,5l", price: "3,80 €" },
    { name: "Eistee Pfirsich / Zitrone", size: "0,5l", price: "3,80 €" },
    { name: "Multivitamin", size: "0,5l", price: "3,80 €" },
    { name: "Johannisbeersaft", size: "Gl. 0,33l", price: "3,80 €" },
    { name: "Apfelsaft", size: "Gl. 0,33l", price: "3,80 €" },
    { name: "Orangensaft", size: "Gl. 0,33l", price: "3,80 €" },
    { name: "Red Bull", size: "0,25l", price: "4,00 €" },
  ],
  alco: [
    { name: "Bier Zipfer", size: "0,5l", price: "4,00 €" },
    { name: "Bier Zipfer", size: "0,33l", price: "3,80 €" },
    { name: "Bier Jelen", size: "0,33l", price: "3,80 €" },
    { name: "Bier Nektar", size: "0,33l", price: "3,80 €" },
    { name: "Bier Karlovacko", size: "0,33l", price: "3,80 €" },
    { name: "Bier Ozuljsko", size: "0,33l", price: "3,80 €" },
    { name: "Bier Zajecarsko", size: "0,33l", price: "3,80 €" },
    { name: "Alkoholfreies Bier", size: "0,5l", price: "4,00 €" },
    { name: "Weißer Spritzer", size: "0,33l", price: "4,00 €" },
    { name: "Jägermeister", size: "0,02l", price: "3,40 €" },
    { name: "Wein", size: "Gl. ¼l", price: "4,40 €" },
  ],
  coffee: [
    {
      name: "Verlängerter, Espresso, Großer Brauner",
      size: "",
      price: "3,60 €",
    },
    {
      name: "Cappuccino, Caffe Latte, Latte Macchiato",
      size: "",
      price: "3,60 €",
    },
  ],
};

const reviews: Review[] = [
  {
    name: "Maria K.",
    initials: "MK",
    rating: 5,
    text: "Absolut hervorragende Cevapcici! Das beste Balkan-Essen in Gmunden. Freundlicher Service und faire Preise. Sehr zu empfehlen!",
    date: "vor 2 Wochen",
  },
  {
    name: "Thomas W.",
    initials: "TW",
    rating: 5,
    text: "Tolles Familienrestaurant mit authentischem osteuropäischem Flair. Die Pljeskavica ist einfach unschlagbar. Wir kommen regelmäßig!",
    date: "vor 1 Monat",
  },
  {
    name: "Sandra M.",
    initials: "SM",
    rating: 4,
    text: "Super Qualität zu fairem Preis. Das Fleisch ist immer frisch und perfekt gewürzt. Die Grillplatte für 4 Personen ist ein Highlight!",
    date: "vor 3 Wochen",
  },
  {
    name: "Klaus B.",
    initials: "KB",
    rating: 5,
    text: "Niki's ist unser Stammlokal. Das Personal ist immer freundlich und das Essen ist top. Echt ein Juwel in Gmunden!",
    date: "vor 2 Monaten",
  },
  {
    name: "Andrea F.",
    initials: "AF",
    rating: 4,
    text: "Gemütliche Atmosphäre, rustikal eingerichtet. Das Cevapcici mit Ajvar und Fladenbrot schmeckt wie hausgemacht. Sehr empfehlenswert!",
    date: "vor 6 Wochen",
  },
  {
    name: "Peter H.",
    initials: "PH",
    rating: 5,
    text: "Erstklassige Qualität! Die Grillspezialitäten sind unübertroffen. Ein echter Geheimtipp für alle Balkanfood-Liebhaber.",
    date: "vor 1 Woche",
  },
];

// ─── Utility Components ───────────────────────────────────────────────────────

function StarRating({ rating, size = "sm" }: { rating: number; size?: "sm" | "lg" }) {
  const sizeClass = size === "lg" ? "text-xl" : "text-sm";
  return (
    <div className={`flex gap-0.5 ${sizeClass}`} aria-label={`${rating} von 5 Sternen`}>
      {[1, 2, 3, 4, 5].map((star) => (
        <span
          key={star}
          className={star <= rating ? "text-amber-400" : "text-gray-200"}
          aria-hidden="true"
        >
          ★
        </span>
      ))}
    </div>
  );
}

function LazyImage({
  src,
  alt,
  className,
  fallbackColor = "#f5f0eb",
}: {
  src: string;
  alt: string;
  className?: string;
  fallbackColor?: string;
}) {
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);

  return (
    <div className={`relative overflow-hidden ${className}`} style={{ backgroundColor: fallbackColor }}>
      {!loaded && !error && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-8 h-8 border-2 border-amber-300 border-t-transparent rounded-full animate-spin" />
        </div>
      )}
      {error && (
        <div className="absolute inset-0 flex flex-col items-center justify-center text-gray-400">
          <span className="text-3xl mb-1">🍽️</span>
          <span className="text-xs">Foto folgt</span>
        </div>
      )}
      {!error && (
        <img
          ref={imgRef}
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          className={`w-full h-full object-cover transition-opacity duration-500 ${loaded ? "opacity-100" : "opacity-0"}`}
          onLoad={() => setLoaded(true)}
          onError={() => setError(true)}
        />
      )}
    </div>
  );
}

// ─── Section Components ───────────────────────────────────────────────────────

function Navbar({ activeSection }: { activeSection: string }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { href: "#about", label: "Über uns" },
    { href: "#menu", label: "Speisekarte" },
    { href: "#drinks", label: "Getränke" },
    { href: "#reviews", label: "Bewertungen" },
    { href: "#contact", label: "Kontakt" },
  ];

  const handleNav = (href: string) => {
    setMenuOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-white/95 backdrop-blur-md shadow-sm" : "bg-transparent"
      }`}
      aria-label="Hauptnavigation"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-18">
          {/* Logo */}
          <button
            onClick={() => handleNav("#hero")}
            className="flex items-center gap-2 group"
            aria-label="Zur Startseite"
          >
            <span className="text-xl font-bold tracking-tight text-stone-900 group-hover:text-amber-700 transition-colors">
              Niki's
              <span className="text-amber-600"> Snack Bar</span>
            </span>
          </button>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-1">
            {links.map((l) => (
              <button
                key={l.href}
                onClick={() => handleNav(l.href)}
                className={`px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                  activeSection === l.href.replace("#", "")
                    ? "text-amber-700 bg-amber-50"
                    : "text-stone-600 hover:text-stone-900 hover:bg-stone-50"
                }`}
              >
                {l.label}
              </button>
            ))}
            <a
              href="tel:+436605732550"
              className="ml-3 px-4 py-2 bg-amber-600 hover:bg-amber-700 text-white text-sm font-semibold rounded-lg transition-colors"
            >
              Jetzt anrufen
            </a>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden p-2 rounded-lg text-stone-700 hover:bg-stone-100 transition-colors"
            aria-label={menuOpen ? "Menü schließen" : "Menü öffnen"}
            aria-expanded={menuOpen}
          >
            <div className="w-5 flex flex-col gap-1">
              <span className={`block h-0.5 bg-current transition-all ${menuOpen ? "rotate-45 translate-y-1.5" : ""}`} />
              <span className={`block h-0.5 bg-current transition-all ${menuOpen ? "opacity-0" : ""}`} />
              <span className={`block h-0.5 bg-current transition-all ${menuOpen ? "-rotate-45 -translate-y-1.5" : ""}`} />
            </div>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ${
          menuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        } bg-white border-t border-stone-100`}
      >
        <div className="px-4 py-3 flex flex-col gap-1">
          {links.map((l) => (
            <button
              key={l.href}
              onClick={() => handleNav(l.href)}
              className="text-left px-3 py-2.5 text-sm font-medium text-stone-700 hover:text-amber-700 hover:bg-amber-50 rounded-lg transition-colors"
            >
              {l.label}
            </button>
          ))}
          <a
            href="tel:+436605732550"
            className="mt-2 px-4 py-2.5 bg-amber-600 text-white text-sm font-semibold rounded-lg text-center"
          >
            Jetzt anrufen
          </a>
        </div>
      </div>
    </nav>
  );
}

function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden"
      aria-label="Hero-Bereich"
    >
      {/* Background Image – the original restaurant photo */}
      <div className="absolute inset-0">
        <img
          src="/images/restaurant-interior.jpg"
          alt="Gemütliches Inneres von Niki's Snack Bar mit rustikalen Holztischen, roten Karogardinen und traditioneller Einrichtung in Gmunden"
          className="w-full h-full object-cover"
          fetchPriority="high"
          decoding="sync"
        />
        {/* Gradient overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-stone-900/85 via-stone-900/60 to-stone-900/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-stone-900/50 via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-32 md:py-40">
        <div className="max-w-2xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-amber-500/20 border border-amber-400/40 backdrop-blur-sm rounded-full px-4 py-1.5 mb-6">
            <span className="text-amber-300 text-sm font-medium">📍 Gmunden, Oberösterreich</span>
          </div>

          {/* Headline */}
          <h1 className="text-5xl sm:text-6xl md:text-7xl font-black text-white leading-tight mb-4 tracking-tight">
            Niki's
            <br />
            <span className="text-amber-400">Snack Bar</span>
          </h1>

          {/* Tagline */}
          <p className="text-lg sm:text-xl text-stone-200 font-light mb-3 leading-relaxed">
            Authentische Cevapcici & osteuropäisches Street Food
          </p>
          <p className="text-sm text-stone-400 mb-8">
            Familiengeführt · Frische Zutaten · Faire Preise ab <strong className="text-amber-400">6,10 €</strong>
          </p>

          {/* Rating badge */}
          <div className="flex items-center gap-2 mb-8">
            <div className="flex">
              {[1, 2, 3, 4, 5].map((s) => (
                <span key={s} className={`text-lg ${s <= 4 ? "text-amber-400" : "text-amber-400/50"}`}>★</span>
              ))}
            </div>
            <span className="text-white font-semibold">4,6</span>
            <span className="text-stone-400 text-sm">(24 Bewertungen)</span>
          </div>

          {/* CTAs */}
          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => document.querySelector("#menu")?.scrollIntoView({ behavior: "smooth" })}
              className="px-6 py-3 bg-amber-500 hover:bg-amber-600 text-white font-semibold rounded-xl transition-all duration-200 hover:shadow-lg hover:shadow-amber-500/25 hover:-translate-y-0.5 text-sm"
            >
              Speisekarte ansehen
            </button>
            <a
              href="tel:+436605732550"
              className="px-6 py-3 bg-white/10 hover:bg-white/20 border border-white/30 text-white font-semibold rounded-xl transition-all duration-200 backdrop-blur-sm text-sm"
            >
              📞 Jetzt anrufen
            </a>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-white/50 animate-bounce">
        <span className="text-xs tracking-widest uppercase">Mehr</span>
        <span className="text-lg">↓</span>
      </div>
    </section>
  );
}

function AboutSection() {
  const features = [
    { icon: "👨‍👩‍👧‍👦", title: "Familiengeführt", desc: "Seit Jahren ein vertrauensvolles Familienunternehmen in Gmunden" },
    { icon: "🌿", title: "Frische Zutaten", desc: "Täglich frisch zubereitet – Qualität die man schmeckt" },
    { icon: "💰", title: "Faire Preise", desc: "Erstklassiges Essen ab 6,10 € – Genuss für jeden Geldbeutel" },
    { icon: "🤝", title: "Freundlich & herzlich", desc: "Persönlicher Service mit echter Gastfreundschaft" },
  ];

  return (
    <section id="about" className="py-20 md:py-24 bg-stone-50" aria-labelledby="about-heading">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Text */}
          <div>
            <span className="inline-block text-amber-600 text-sm font-semibold tracking-widest uppercase mb-3">
              Über uns
            </span>
            <h2 id="about-heading" className="text-3xl sm:text-4xl font-bold text-stone-900 mb-5 leading-tight">
              Mehr als nur ein Snack –<br />
              <span className="text-amber-600">ein Stück Heimat</span>
            </h2>
            <p className="text-stone-600 text-base leading-relaxed mb-5">
              Niki's Snack Bar ist ein familiengeführter Imbiss im Herzen von Gmunden, der die besten
              Spezialitäten der osteuropäischen Küche anbietet. Mit Leidenschaft und Liebe zum Detail
              bereiten wir täglich frische Cevapcici, Pljeskavica und viele weitere Grillgerichte zu.
            </p>
            <p className="text-stone-500 text-sm leading-relaxed mb-8">
              Unsere Gäste schätzen die authentische Atmosphäre, die gemütliche Einrichtung und den
              persönlichen Service. Bei uns fühlt man sich wie zuhause – mit dem Geschmack der Heimat.
            </p>
            <div className="flex flex-wrap gap-3">
              <div className="flex items-center gap-2 bg-amber-50 border border-amber-200 rounded-full px-4 py-1.5">
                <span className="text-amber-600">★</span>
                <span className="text-sm font-medium text-stone-700">4,6 Google Bewertung</span>
              </div>
              <div className="flex items-center gap-2 bg-green-50 border border-green-200 rounded-full px-4 py-1.5">
                <span className="text-green-600">✓</span>
                <span className="text-sm font-medium text-stone-700">24 zufriedene Gäste</span>
              </div>
            </div>
          </div>

          {/* Image + Features */}
          <div className="space-y-4">
            {/* Restaurant image */}
            <div className="rounded-2xl overflow-hidden shadow-lg aspect-[4/3]">
              <LazyImage
                src="/images/restaurant-interior.jpg"
                alt="Gemütliches Inneres von Niki's Snack Bar mit rustikalen Holzmöbeln und traditioneller Atmosphäre"
                className="w-full h-full"
              />
            </div>
            {/* Feature cards grid */}
            <div className="grid grid-cols-2 gap-3">
              {features.map((f) => (
                <div
                  key={f.title}
                  className="bg-white border border-stone-100 rounded-xl p-4 hover:shadow-md transition-shadow"
                >
                  <span className="text-2xl mb-2 block">{f.icon}</span>
                  <h3 className="text-sm font-semibold text-stone-900 mb-1">{f.title}</h3>
                  <p className="text-xs text-stone-500 leading-relaxed">{f.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function MenuSection() {
  const [activeCategory, setActiveCategory] = useState("specials");

  const currentCategory = menuCategories.find((c) => c.id === activeCategory)!;

  return (
    <section id="menu" className="py-20 md:py-24 bg-white" aria-labelledby="menu-heading">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-10">
          <span className="inline-block text-amber-600 text-sm font-semibold tracking-widest uppercase mb-3">
            Speisekarte
          </span>
          <h2 id="menu-heading" className="text-3xl sm:text-4xl font-bold text-stone-900 mb-4">
            Unsere Gerichte
          </h2>
          <p className="text-stone-500 max-w-xl mx-auto text-sm">
            Handgemacht, frisch zubereitet und mit echter Leidenschaft serviert. Von Cevapcici bis Schnitzel – für jeden etwas dabei.
          </p>
        </div>

        {/* Featured food images */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
          {[
            { src: "/images/cevapcici-plate.jpg", alt: "Frisch gegrillte Cevapcici mit Fladenbrot und Ajvar bei Niki's Snack Bar" },
            { src: "/images/pljeskavica-burger.jpg", alt: "Saftige Pljeskavica im Fladenbrot mit Ajvar und frischem Gemüse" },
            { src: "/images/grilled-platter.jpg", alt: "Niki's Grillplatte mit Cevapcici, Pljeskavica und gegrilltem Gemüse für 4 Personen" },
          ].map((img, i) => (
            <div key={i} className="rounded-xl overflow-hidden aspect-[4/3] shadow-sm">
              <LazyImage src={img.src} alt={img.alt} className="w-full h-full" />
            </div>
          ))}
        </div>

        {/* Category tabs */}
        <div className="flex flex-wrap gap-2 mb-8 justify-center">
          {menuCategories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                activeCategory === cat.id
                  ? "bg-amber-600 text-white shadow-sm shadow-amber-200"
                  : "bg-stone-100 text-stone-600 hover:bg-stone-200"
              }`}
              aria-selected={activeCategory === cat.id}
              role="tab"
            >
              <span>{cat.emoji}</span>
              <span>{cat.label}</span>
            </button>
          ))}
        </div>

        {/* Menu items grid */}
        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
          role="tabpanel"
          aria-label={currentCategory.label}
        >
          {currentCategory.items.map((item) => (
            <div
              key={item.name}
              className="group bg-stone-50 hover:bg-white border border-stone-100 hover:border-amber-200 rounded-xl p-5 transition-all duration-200 hover:shadow-md relative"
            >
              {item.badge && (
                <span className="absolute top-3 right-3 bg-amber-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">
                  {item.badge}
                </span>
              )}
              <div className="flex items-start justify-between gap-2 mb-2">
                <div>
                  <h3 className="font-semibold text-stone-900 text-sm leading-snug">{item.name}</h3>
                  {item.nameDE && (
                    <span className="text-stone-500 text-xs">{item.nameDE}</span>
                  )}
                </div>
                <span className="text-amber-700 font-bold text-base whitespace-nowrap ml-2">
                  {item.price}
                </span>
              </div>
              <p className="text-stone-500 text-xs leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>

        {/* Note */}
        <p className="text-center text-xs text-stone-400 mt-6">
          Alle Preise inkl. MwSt. · Allergenliste auf Anfrage erhältlich.
        </p>
      </div>
    </section>
  );
}

function DrinksSection() {
  const [activeTab, setActiveTab] = useState<"nonAlco" | "alco" | "coffee">("nonAlco");

  const tabs = [
    { id: "nonAlco" as const, label: "Alkoholfrei", emoji: "🥤" },
    { id: "alco" as const, label: "Alkoholisch", emoji: "🍺" },
    { id: "coffee" as const, label: "Kaffee", emoji: "☕" },
  ];

  const currentItems = drinks[activeTab];

  return (
    <section id="drinks" className="py-20 md:py-24 bg-stone-900" aria-labelledby="drinks-heading">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <span className="inline-block text-amber-400 text-sm font-semibold tracking-widest uppercase mb-3">
            Getränkekarte
          </span>
          <h2 id="drinks-heading" className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Erfrischende Getränke
          </h2>
          <p className="text-stone-400 text-sm max-w-md mx-auto">
            Von klassischen Softdrinks über Balkan-Biere bis hin zu Kaffee – für jeden Durst das Richtige.
          </p>
        </div>

        {/* Tabs */}
        <div className="flex justify-center gap-2 mb-8">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium transition-all ${
                activeTab === tab.id
                  ? "bg-amber-500 text-white"
                  : "bg-stone-800 text-stone-400 hover:bg-stone-700 hover:text-white"
              }`}
              aria-selected={activeTab === tab.id}
              role="tab"
            >
              <span>{tab.emoji}</span>
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Drinks grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 max-w-4xl mx-auto">
          {currentItems.map((item, idx) => (
            <div
              key={idx}
              className="flex items-center justify-between bg-stone-800 rounded-xl px-5 py-3.5 hover:bg-stone-700 transition-colors"
            >
              <div>
                <p className="text-white text-sm font-medium leading-snug">{item.name}</p>
                {item.size && <p className="text-stone-500 text-xs mt-0.5">{item.size}</p>}
              </div>
              <span className="text-amber-400 font-bold text-sm ml-4 whitespace-nowrap">{item.price}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ReviewsSection() {
  const [page, setPage] = useState(0);
  const perPage = 3;
  const totalPages = Math.ceil(reviews.length / perPage);
  const visibleReviews = reviews.slice(page * perPage, page * perPage + perPage);

  return (
    <section id="reviews" className="py-20 md:py-24 bg-amber-50" aria-labelledby="reviews-heading">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-10">
          <span className="inline-block text-amber-600 text-sm font-semibold tracking-widest uppercase mb-3">
            Bewertungen
          </span>
          <h2 id="reviews-heading" className="text-3xl sm:text-4xl font-bold text-stone-900 mb-4">
            Was unsere Gäste sagen
          </h2>

          {/* Overall rating */}
          <div className="inline-flex items-center gap-4 bg-white border border-amber-200 rounded-2xl px-6 py-4 shadow-sm">
            <div className="text-center">
              <div className="text-4xl font-black text-stone-900">4,6</div>
              <StarRating rating={5} size="lg" />
              <div className="text-xs text-stone-400 mt-1">24 Bewertungen</div>
            </div>
            <div className="w-px h-12 bg-stone-200" />
            <div className="text-left">
              {[
                { label: "Cevapcici", pct: 95 },
                { label: "Service", pct: 90 },
                { label: "Preis-Leistung", pct: 92 },
              ].map((b) => (
                <div key={b.label} className="flex items-center gap-2 mb-1">
                  <span className="text-xs text-stone-500 w-28">{b.label}</span>
                  <div className="w-24 h-1.5 bg-stone-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-amber-400 rounded-full"
                      style={{ width: `${b.pct}%` }}
                    />
                  </div>
                  <span className="text-xs text-stone-500">{b.pct}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Review cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-6">
          {visibleReviews.map((review) => (
            <div
              key={review.name}
              className="bg-white rounded-2xl p-5 shadow-sm border border-stone-100 hover:shadow-md transition-shadow"
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-full bg-amber-500 flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                  {review.initials}
                </div>
                <div>
                  <p className="font-semibold text-stone-900 text-sm">{review.name}</p>
                  <p className="text-stone-400 text-xs">{review.date}</p>
                </div>
              </div>
              <StarRating rating={review.rating} />
              <p className="text-stone-600 text-sm leading-relaxed mt-3">"{review.text}"</p>
            </div>
          ))}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex justify-center gap-2">
            {Array.from({ length: totalPages }).map((_, i) => (
              <button
                key={i}
                onClick={() => setPage(i)}
                className={`w-2.5 h-2.5 rounded-full transition-all ${
                  page === i ? "bg-amber-600 w-6" : "bg-stone-300 hover:bg-stone-400"
                }`}
                aria-label={`Seite ${i + 1}`}
                aria-current={page === i ? "page" : undefined}
              />
            ))}
          </div>
        )}

        {/* Google CTA */}
        <div className="text-center mt-8">
          <a
            href="https://maps.google.com/?q=Niki's+Snack+Bar+Gmunden"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm text-stone-500 hover:text-amber-700 transition-colors"
          >
            <span>Alle Bewertungen auf Google ansehen</span>
            <span>→</span>
          </a>
        </div>
      </div>
    </section>
  );
}

function ContactSection() {
  return (
    <section id="contact" className="py-20 md:py-24 bg-white" aria-labelledby="contact-heading">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <span className="inline-block text-amber-600 text-sm font-semibold tracking-widest uppercase mb-3">
            Kontakt
          </span>
          <h2 id="contact-heading" className="text-3xl sm:text-4xl font-bold text-stone-900 mb-4">
            Besuchen Sie uns
          </h2>
          <p className="text-stone-500 text-sm max-w-md mx-auto">
            Wir freuen uns auf Ihren Besuch! Kommen Sie vorbei und genießen Sie authentisches osteuropäisches Essen in gemütlicher Atmosphäre.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          {/* Contact info cards */}
          <div className="space-y-4">
            {[
              {
                icon: "📍",
                title: "Adresse",
                content: "Grüner Wald 14\n4810 Gmunden, Österreich",
                link: "https://maps.google.com/?q=Grüner+Wald+14,+4810+Gmunden",
                linkText: "In Google Maps öffnen",
              },
              {
                icon: "📞",
                title: "Telefon",
                content: "+43 660 5732550",
                link: "tel:+436605732550",
                linkText: "Jetzt anrufen",
              },
              {
                icon: "🕐",
                title: "Öffnungszeiten",
                content: "Mo–Sa: 10:00 – 21:00 Uhr\nSo: 11:00 – 20:00 Uhr",
                link: null,
                linkText: null,
              },
            ].map((item) => (
              <div
                key={item.title}
                className="flex items-start gap-4 bg-stone-50 border border-stone-100 rounded-xl p-5 hover:border-amber-200 hover:bg-amber-50/30 transition-all"
              >
                <span className="text-2xl mt-0.5 flex-shrink-0">{item.icon}</span>
                <div className="flex-1">
                  <h3 className="font-semibold text-stone-900 text-sm mb-1">{item.title}</h3>
                  <p className="text-stone-600 text-sm whitespace-pre-line leading-relaxed">{item.content}</p>
                  {item.link && (
                    <a
                      href={item.link}
                      target={item.link.startsWith("http") ? "_blank" : undefined}
                      rel={item.link.startsWith("http") ? "noopener noreferrer" : undefined}
                      className="inline-flex items-center gap-1 mt-2 text-amber-700 text-xs font-medium hover:text-amber-900 transition-colors"
                    >
                      {item.linkText} <span>→</span>
                    </a>
                  )}
                </div>
              </div>
            ))}

            {/* Quick CTA */}
            <div className="bg-amber-600 rounded-xl p-5 text-white">
              <h3 className="font-bold text-base mb-1">Tischreservierung</h3>
              <p className="text-amber-100 text-sm mb-3">
                Rufen Sie uns an oder besuchen Sie uns einfach – wir heißen Sie herzlich willkommen!
              </p>
              <a
                href="tel:+436605732550"
                className="inline-flex items-center gap-2 bg-white text-amber-700 font-semibold text-sm px-4 py-2 rounded-lg hover:bg-amber-50 transition-colors"
              >
                📞 +43 660 5732550
              </a>
            </div>
          </div>

          {/* Map embed */}
          <div className="rounded-2xl overflow-hidden shadow-md border border-stone-100 h-full min-h-80">
            <iframe
              title="Niki's Snack Bar Standort – Grüner Wald 14, 4810 Gmunden auf Google Maps"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2681.3!2d13.8!3d47.91!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x477467b3!2sGr%C3%BCner+Wald+14%2C+4810+Gmunden!5e0!3m2!1sde!2sat!4v1234567890"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: "320px" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              aria-label="Google Maps Karte mit dem Standort von Niki's Snack Bar in Gmunden"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-stone-900 text-stone-400 py-10" aria-label="Footer">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
          {/* Brand */}
          <div>
            <h3 className="text-white font-bold text-lg mb-2">
              Niki's <span className="text-amber-400">Snack Bar</span>
            </h3>
            <p className="text-sm leading-relaxed">
              Authentisches osteuropäisches Essen in Gmunden. Familiengeführt, frisch und fair.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-3">Schnellnavigation</h4>
            <ul className="space-y-1.5 text-sm">
              {["#about", "#menu", "#drinks", "#reviews", "#contact"].map((href) => {
                const labels: Record<string, string> = {
                  "#about": "Über uns",
                  "#menu": "Speisekarte",
                  "#drinks": "Getränke",
                  "#reviews": "Bewertungen",
                  "#contact": "Kontakt",
                };
                return (
                  <li key={href}>
                    <button
                      onClick={() => document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })}
                      className="hover:text-amber-400 transition-colors"
                    >
                      {labels[href]}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-3">Kontakt</h4>
            <address className="not-italic text-sm space-y-1.5">
              <p>Grüner Wald 14</p>
              <p>4810 Gmunden, Österreich</p>
              <a href="tel:+436605732550" className="block hover:text-amber-400 transition-colors mt-2">
                +43 660 5732550
              </a>
            </address>
          </div>
        </div>

        <div className="border-t border-stone-800 pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs">
          <p>© {new Date().getFullYear()} Niki's Snack Bar, Gmunden. Alle Rechte vorbehalten.</p>
          <p className="flex items-center gap-1">
            Gemacht mit <span className="text-red-500">♥</span> in Gmunden
          </p>
        </div>
      </div>
    </footer>
  );
}

// ─── Main App ─────────────────────────────────────────────────────────────────

export default function App() {
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    const sections = ["hero", "about", "menu", "drinks", "reviews", "contact"];
    const observers = sections.map((id) => {
      const el = document.getElementById(id);
      if (!el) return null;
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActiveSection(id); },
        { threshold: 0.4 }
      );
      obs.observe(el);
      return obs;
    });

    return () => observers.forEach((o) => o?.disconnect());
  }, []);

  return (
    <div className="font-['Inter',sans-serif] antialiased text-stone-900 bg-white scroll-smooth">
      <Navbar activeSection={activeSection} />
      <main>
        <HeroSection />
        <AboutSection />
        <MenuSection />
        <DrinksSection />
        <ReviewsSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
