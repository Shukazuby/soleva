"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Search } from "lucide-react";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { allColors, categories, products } from "../catalog";
import { ProductCard } from "./product-card";
import { SizeGuide } from "./product-detail";

const edits = [
  { name: "The Everyday Clog", copy: "Playful, lightweight and effortlessly comfortable.", tone: "#eadc9c", product: products[0] },
  { name: "The Ballet Edit", copy: "Elegant, understated and timeless.", tone: "#e9cacc", product: products[2] },
  { name: "The Modern Loafer", copy: "Sophisticated footwear for everyday confidence.", tone: "#d8c0aa", product: products[4] },
  { name: "The Comfort Collection", copy: "Relaxed essentials designed for effortless movement.", tone: "#cdd0b8", product: products[6] },
];

const looks = [
  { name: "Slow mornings, sunlit streets.", alt: "Model in ivory trousers and oxblood clogs sitting outside a terracotta building", product: products[0], hotspot: ["67%", "78%"] },
  { name: "Somewhere after work.", alt: "Model in tailored trousers and leather loafers walking through a sunlit modernist building", product: products[4], hotspot: ["37%", "91%"] },
  { name: "A softer kind of statement.", alt: "Model in a burgundy skirt wearing cream bow ballet flats", product: products[3], hotspot: ["62%", "77%"] },
];

const moods = [
  { name: "Everyday comfort", products: [0, 6, 8], tone: "#eadc9c" },
  { name: "Office-ready elegance", products: [4, 5, 10], tone: "#d8c0aa" },
  { name: "Casual weekend style", products: [1, 7, 9], tone: "#cdd0b8" },
  { name: "Feminine and minimal", products: [2, 3, 10], tone: "#e9cacc" },
  { name: "Effortless slip-ons", products: [8, 9, 10], tone: "#e4d1bf" },
];

function Hero() {
  const hero = useRef<HTMLElement>(null);
  const visual = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(".hero-line span", { yPercent: 106, duration: 1.05, stagger: 0.13, ease: "power4.out" });
      gsap.from(".hero-intro", { y: 20, opacity: 0, duration: 0.75, delay: 0.28, stagger: 0.09 });
      gsap.from(".hero-visual picture", { scale: 1.08, opacity: 0, duration: 1.15, ease: "power2.out" });
    }, hero);
    media.add("(pointer: fine) and (min-width: 800px) and (prefers-reduced-motion: no-preference)", () => {
      const element = hero.current;
      if (!element) return;
      gsap.to(".hero-visual img", {
        yPercent: 8,
        ease: "none",
        scrollTrigger: { trigger: element, start: "top top", end: "bottom top", scrub: true },
      });
      const moveX = gsap.quickTo(visual.current, "x", { duration: 0.65 });
      const moveY = gsap.quickTo(visual.current, "y", { duration: 0.65 });
      const rotate = gsap.quickTo(visual.current, "rotation", { duration: 0.7 });
      const move = (event: PointerEvent) => {
        const rect = element.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - 0.5;
        const y = (event.clientY - rect.top) / rect.height - 0.5;
        moveX(x * 20);
        moveY(y * 14);
        rotate(x * 1.6);
      };
      const reset = () => { moveX(0); moveY(0); rotate(0); };
      element.addEventListener("pointermove", move);
      element.addEventListener("pointerleave", reset);
      return () => { element.removeEventListener("pointermove", move); element.removeEventListener("pointerleave", reset); };
    });
    return () => media.revert();
  }, []);

  return <section ref={hero} className="hero" aria-labelledby="hero-title">
    <div ref={visual} className="hero-visual">
      <picture>
        <source media="(max-width: 680px)" srcSet="/soleva/drift-cutout.webp" />
        <Image src="/soleva/hero.webp" alt="Floating oxblood SOLEVA clogs" fill preload sizes="(max-width: 680px) 100vw, 74vw" />
      </picture>
    </div>
    <div className="hero-content">
      <p className="eyebrow hero-intro"><span className="hero-rule" /> THE EVERYDAY EDIT</p>
      <h1 id="hero-title"><span className="hero-line"><span>Every step.</span></span><span className="hero-line"><span>Your style.</span></span></h1>
      <p className="hero-copy hero-intro">From slow mornings to busy streets. Discover footwear designed to move with you.</p>
      <div className="hero-actions hero-intro"><a className="button filled" href="#shop">Shop the Collection <ArrowUpRight size={17} /></a><a className="hero-secondary" href="#find">Explore Your Style <ArrowUpRight size={15} /></a></div>
    </div>
    <div className="hero-foot"><a href="#collections"><ArrowDown size={16} /> Scroll to explore</a><Link href="/products/the-drift-clog">THE DRIFT CLOG <ArrowUpRight size={15} /></Link></div>
  </section>;
}

function Showcase() {
  const [active, setActive] = useState(0);
  const wrapper = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const trigger = useRef<ScrollTrigger | null>(null);
  const edit = edits[active];

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add("(min-width: 760px) and (prefers-reduced-motion: no-preference)", () => {
      trigger.current = ScrollTrigger.create({
        trigger: wrapper.current,
        start: "top top",
        end: "bottom bottom",
        onUpdate: self => setActive(Math.min(edits.length - 1, Math.floor(self.progress * edits.length))),
      });
      const drift = gsap.to(".showcase-image", {
        y: -42,
        rotation: 5,
        ease: "none",
        scrollTrigger: { trigger: wrapper.current, start: "top bottom", end: "bottom top", scrub: true },
      });
      return () => { trigger.current?.kill(); trigger.current = null; drift.kill(); };
    }, wrapper);
    return () => media.revert();
  }, []);

  useEffect(() => {
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(".showcase-shoe", { clipPath: "inset(0 100% 0 0)", scale: 0.83, rotation: -12, ease: "power3.out", duration: 0.72 });
      gsap.from(".showcase-text", { y: 28, opacity: 0, duration: 0.48, ease: "power2.out" });
    }, stage);
    return () => media.revert();
  }, [active]);

  function select(index: number) {
    const scroll = trigger.current;
    if (scroll) window.scrollTo({ top: scroll.start + (scroll.end - scroll.start) * (index + 0.35) / edits.length, behavior: "instant" });
    setActive(index);
  }

  return <section ref={wrapper} className="showcase-wrap" id="collections" aria-label="Footwear collections">
    <div ref={stage} className="showcase-stage" style={{ "--edit-tone": edit.tone } as CSSProperties}>
      <p className="eyebrow showcase-label">THE SOLEVA COLLECTIONS</p>
      <div className="showcase-inner">
        <div className="showcase-text" key={edit.name}><p className="eyebrow">0{active + 1} / 0{edits.length}</p><h2>{edit.name}</h2><p>{edit.copy}</p><Link className="underlink" href={`/products/${edit.product.slug}`}>Discover the pair <ArrowUpRight size={16} /></Link></div>
        <div className="showcase-image"><div key={active} className={`showcase-shoe ${active === 0 ? "cutout" : ""}`}><Image src={active === 0 ? "/soleva/drift-cutout.webp" : edit.product.variants[0].image} alt={edit.product.name} fill sizes="(max-width: 760px) 80vw, 54vw" /></div></div>
      </div>
      <div className="showcase-nav" aria-label="Choose a collection">{edits.map((item, index) => <button key={item.name} aria-label={item.name} aria-pressed={active === index} onClick={() => select(index)}>0{index + 1}</button>)}</div>
    </div>
  </section>;
}

const categoryPreviews = {
  Clogs: { image: "/soleva/look-0.webp", alt: looks[0].alt, product: looks[0].product },
  "Ballet Flats": { image: "/soleva/look-2.webp", alt: looks[2].alt, product: looks[2].product },
  Loafers: { image: "/soleva/look-1.webp", alt: looks[1].alt, product: looks[1].product },
  Sandals: {
    image: "/soleva/category-sandals.webp",
    alt: "Model in ivory trousers wearing olive two-buckle sandals on sunlit stone steps",
    product: products[6],
  },
  "Slip-ons": {
    image: "/soleva/category-slipons.webp",
    alt: "Model in rolled olive trousers wearing sand canvas slip-ons",
    product: products[8],
  },
  Mules: {
    image: "/soleva/category-mules.webp",
    alt: "Model in cuffed trousers wearing espresso suede mules on terracotta tiles",
    product: products[10],
  },
  "Comfort Collection": {
    image: "/soleva/category-comfort.webp",
    alt: "Seated model in linen trousers wearing tan crossover sandals",
    product: products[7],
  },
} satisfies Record<(typeof categories)[number], { image: string; alt: string; product: (typeof products)[number] }>;

function CategoryDiscovery({ choose }: { choose: (category: string) => void }) {
  const [active, setActive] = useState<(typeof categories)[number]>(categories[0]);
  const { image, alt, product } = categoryPreviews[active];
  return <section className="category-section page-space" aria-labelledby="category-title">
    <p className="eyebrow">THE SHOE WARDROBE</p>
    <div className="category-grid">
      <div><h2 className="section-title" id="category-title">Find your stride.</h2>
        <div className="category-list">{categories.map(category => <button key={category} className={active === category ? "active" : ""} onPointerEnter={() => setActive(category)} onFocus={() => setActive(category)} onClick={() => { setActive(category); choose(category); }}>{category}<ArrowUpRight size={22} /></button>)}</div>
      </div>
      <div className="category-art">
        <Image src={image} alt={alt} fill sizes="(max-width: 760px) 92vw, 50vw" />
        <div className="category-product" key={product.slug}><Image src={product.variants[0].image} alt={product.name} fill sizes="200px" /></div>
      </div>
    </div>
  </section>;
}

function Shop({ category, setCategory }: { category: string; setCategory: (value: string) => void }) {
  const [search, setSearch] = useState("");
  const [size, setSize] = useState("");
  const [color, setColor] = useState("");
  const [price, setPrice] = useState("");
  const [sort, setSort] = useState("featured");
  const [edit, setEdit] = useState("all");
  const query = search.trim().toLowerCase();
  const matches = products.filter(product => {
    const categoryMatch = category === "" || product.category === category || (category === "Comfort Collection" && ["Clogs", "Sandals", "Slip-ons"].includes(product.category));
    return categoryMatch
      && (!query || [product.name, product.category, product.material, ...product.variants.map(variant => variant.name)].join(" ").toLowerCase().includes(query))
      && (!size || product.sizes.includes(Number(size)))
      && (!color || product.variants.some(variant => variant.name === color))
      && (!price || product.price <= Number(price))
      && (edit === "all" || (edit === "new" ? product.newArrival : product.bestseller));
  });
  if (sort === "low") matches.sort((a, b) => a.price - b.price);
  if (sort === "high") matches.sort((a, b) => b.price - a.price);
  if (sort === "name") matches.sort((a, b) => a.name.localeCompare(b.name));

  function reset() {
    setCategory(""); setSearch(""); setSize(""); setColor(""); setPrice(""); setSort("featured"); setEdit("all");
  }

  return <section id="shop" className="shop page-space" aria-labelledby="shop-title">
    <div className="section-heading"><div><p className="eyebrow">THE SOLEVA SHOP</p><h2 className="section-title" id="shop-title">Good shoes.<br />Good days.</h2></div><p>Well-made pairs for wherever the day takes you.</p></div>
    <div className="shop-tabs" aria-label="Shop edits">{[["all", "Shop all"], ["new", "New Arrivals"], ["best", "Bestsellers"]].map(([value, label]) => <button type="button" key={value} aria-pressed={edit === value} onClick={() => { setEdit(value); setCategory(""); }}>{label}</button>)}</div>
    <div className="filters">
      <label className="shop-search"><Search size={18} /><input id="shop-search" value={search} onChange={event => setSearch(event.target.value)} type="search" placeholder="Search footwear" aria-label="Search footwear" /></label>
      <label><select aria-label="Category" value={category} onChange={event => setCategory(event.target.value)}><option value="">All categories</option>{categories.map(item => <option key={item}>{item}</option>)}</select></label>
      <label><select aria-label="EU size" value={size} onChange={event => setSize(event.target.value)}><option value="">All sizes</option>{[36, 37, 38, 39, 40, 41, 42].map(item => <option key={item} value={item}>EU {item}</option>)}</select></label>
      <label><select aria-label="Colour" value={color} onChange={event => setColor(event.target.value)}><option value="">All colours</option>{allColors.map(item => <option key={item}>{item}</option>)}</select></label>
      <label><select aria-label="Maximum price" value={price} onChange={event => setPrice(event.target.value)}><option value="">All prices</option><option value="30000">Up to ₦30,000</option><option value="40000">Up to ₦40,000</option><option value="50000">Up to ₦50,000</option></select></label>
      <label><select aria-label="Sort products" value={sort} onChange={event => setSort(event.target.value)}><option value="featured">Featured</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option><option value="name">Name: A–Z</option></select></label>
    </div>
    <div className="results-summary"><p role="status">{matches.length} {matches.length === 1 ? "style" : "styles"}</p>{(category || query || size || color || price || sort !== "featured" || edit !== "all") && <button className="text-button" onClick={reset}>Clear filters</button>}</div>
    {matches.length ? <div className="product-grid">{matches.map(product => <ProductCard key={product.slug} product={product} color={color} />)}</div> : <p className="empty-results">No pairs match these filters. Try a different size, colour, or search term.</p>}
  </section>;
}

function FindYourSole() {
  const [active, setActive] = useState(0);
  const mood = moods[active];
  return <section className="finder page-space" id="find" aria-labelledby="finder-title" style={{ "--mood": mood.tone } as CSSProperties}>
    <p className="eyebrow">A LITTLE SOLE SEARCHING</p><h2 id="finder-title" className="section-title">Find Your Sole.</h2>
    <p>What are you looking for?</p>
    <div className="mood-list" aria-label="Style preferences">{moods.map((item, index) => <button key={item.name} aria-pressed={active === index} onClick={() => setActive(index)}>{item.name}</button>)}</div>
    <div key={active} className="finder-results" aria-label={`Recommended for ${mood.name.toLowerCase()}`}>{mood.products.map(index => <ProductCard key={index} product={products[index]} />)}</div>
  </section>;
}

function Lookbook() {
  const rail = useRef<HTMLDivElement>(null);
  const [hotspot, setHotspot] = useState<number | null>(null);
  const [edges, setEdges] = useState({ start: true, end: false });

  useEffect(() => {
    const element = rail.current;
    if (!element) return;
    const update = () => setEdges({
      start: element.scrollLeft <= 4,
      end: element.scrollLeft >= element.scrollWidth - element.clientWidth - 4,
    });
    update();
    element.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      element.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  useEffect(() => {
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const photos = rail.current?.querySelectorAll<HTMLElement>(".look-photo");
      if (!photos || typeof IntersectionObserver === "undefined") return;
      const observer = new IntersectionObserver(entries => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const image = entry.target.querySelector("img");
          gsap.fromTo(image, { clipPath: "inset(10% 0 12% 0)", scale: 1.07 }, {
            clipPath: "inset(0 0 0 0)", scale: 1, duration: 0.74, ease: "power2.out", clearProps: "transform,clipPath",
          });
          observer.unobserve(entry.target);
        }
      }, { threshold: 0.2 });
      photos.forEach(photo => observer.observe(photo));
      return () => {
        observer.disconnect();
        photos.forEach(photo => {
          const image = photo.querySelector("img");
          gsap.killTweensOf(image);
          image?.style.removeProperty("transform");
          image?.style.removeProperty("clip-path");
        });
      };
    }, rail);
    return () => media.revert();
  }, []);

  function move(direction: number) {
    const element = rail.current;
    if (!element) return;
    const slides = [...element.querySelectorAll("article")];
    const first = slides[0];
    if (!first) return;
    const limit = element.scrollWidth - element.clientWidth;
    const starts = slides.map(slide => Math.min(limit, slide.offsetLeft - first.offsetLeft));
    const position = element.scrollLeft;
    const target = direction > 0
      ? starts.find(start => start > position + 8)
      : starts.findLast(start => start < position - 8);
    if (target === undefined) return;
    element.scrollTo({ left: target, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  }

  return <section className="lookbook" id="lookbook" aria-labelledby="lookbook-title">
    <div className="section-heading page-space"><div><p className="eyebrow">THE SOLEVA LOOKBOOK</p><h2 id="lookbook-title" className="section-title">Out in the world.</h2></div>
      <div className="look-controls"><button className="icon-button" aria-label="Previous look" disabled={edges.start} onClick={() => move(-1)}><ArrowLeft /></button><button className="icon-button" aria-label="Next look" disabled={edges.end} onClick={() => move(1)}><ArrowRight /></button></div>
    </div>
    <div className="look-rail" ref={rail} tabIndex={0} role="region" aria-label="Scrollable outfit gallery">
      {looks.map((look, index) => <article key={look.name} className="look">
        <div className="look-photo">
          <Image src={`/soleva/look-${index}.webp`} alt={look.alt} fill sizes="(max-width: 680px) 86vw, 58vw" />
          <button className="hotspot" style={{ left: look.hotspot[0], top: look.hotspot[1] }} aria-label={`Show featured shoe: ${look.product.name}`} aria-expanded={hotspot === index} aria-controls={`look-hotspot-${index}`} onClick={() => setHotspot(hotspot === index ? null : index)}>+</button>
          <Link className="hotspot-label" id={`look-hotspot-${index}`} hidden={hotspot !== index} href={`/products/${look.product.slug}`}>{look.product.name} <ArrowUpRight size={15} /></Link>
        </div>
        <div className="look-caption"><h3>{look.name}</h3><Link className="underlink" href={`/products/${look.product.slug}`}>Shop the Look <ArrowUpRight size={16} /></Link></div>
      </article>)}
    </div>
  </section>;
}

function Brand() {
  return <>
    <section id="story" className="story">
      <div className="story-photo"><Image src="/soleva/packaging.webp" alt="SOLEVA shoebox, a burgundy clog, and footwear materials on a sunlit studio plinth" fill sizes="(max-width: 760px) 100vw, 50vw" /></div>
      <div className="story-copy"><p className="eyebrow">OUR STORY</p><h2 className="section-title">Walk your own way.</h2><p>Imagined in Lagos, SOLEVA makes room for ease in the everyday. We take familiar shapes and give them a softer step, a richer colour, or a detail worth noticing.</p><p>Because what feels good should look like you.</p><a className="underlink" href="#shop">Meet the collection <ArrowUpRight size={17} /></a></div>
    </section>
    <section className="guides page-space" id="help" aria-labelledby="help-title">
      <div><p className="eyebrow">HERE TO HELP</p><h2 className="section-title" id="help-title">The finer details.</h2></div>
      <div>
        <details className="info-accordion" id="size-guide"><summary>Size guide</summary><SizeGuide /></details>
        <details className="info-accordion" id="care"><summary>Footwear care guide</summary><p>Wipe molded clogs with lukewarm water and mild soap. Clean leather with a soft damp cloth, brush suede when dry, and spot-clean canvas. Let every pair air-dry in the shade.</p></details>
        <details className="info-accordion"><summary>Can I order a pair?</summary><p>SOLEVA is a fictional brand concept. The bag and checkout let you try the shopping experience and generate a demo summary.</p></details>
        <details className="info-accordion"><summary>How do I choose between sizes?</summary><p>Measure both feet and use the larger measurement. If you’re between two sizes, start with the larger one.</p></details>
        <details className="info-accordion"><summary>Where can I find the pairs from the lookbook?</summary><p>Open a hotspot on a lookbook photo or select “Shop the Look” to see the featured pair, available colours and sizes.</p></details>
      </div>
    </section>

  </>;
}

export function Home() {
  const [category, setCategory] = useState("");
  const [shopVersion, setShopVersion] = useState(0);
  const shopTarget = useRef<HTMLDivElement>(null);

  function choose(category: string) {
    setCategory(category);
    setShopVersion(version => version + 1);
    shopTarget.current?.scrollIntoView();
    shopTarget.current?.focus({ preventScroll: true });
  }

  return <main id="main">
    <Hero />
    <Showcase />
    <CategoryDiscovery choose={choose} />
    <div ref={shopTarget} className="shop-target" tabIndex={-1}><Shop key={shopVersion} category={category} setCategory={setCategory} /></div>
    <FindYourSole />
    <Lookbook />
    <Brand />
  </main>;
}
