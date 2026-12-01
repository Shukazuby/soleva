"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart, Menu, Search, ShoppingBag, X } from "lucide-react";
import { createContext, useContext, useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { money, products, type Product } from "../catalog";

type Line = { slug: string; color: string; size: number; quantity: number };
type Order = { lines: Line[]; total: number; name: string };
type Saved = { bag: Line[]; wishlist: string[] };
type Panel = "bag" | "wishlist" | "menu" | "checkout" | "order";
const empty: Saved = { bag: [], wishlist: [] };
const key = "soleva-store-v1";
const events = new Set<() => void>();
let snapshot: Saved | undefined;

function read() {
  if (snapshot) return snapshot;
  try {
    const value = localStorage.getItem(key);
    snapshot = value ? JSON.parse(value) as Saved : empty;
  } catch {
    snapshot = empty;
  }
  return snapshot;
}

function subscribe(callback: () => void) {
  events.add(callback);
  function sync(event: StorageEvent) {
    if (event.key === key || event.key === null) {
      snapshot = undefined;
      callback();
    }
  }
  window.addEventListener("storage", sync);
  return () => {
    events.delete(callback);
    window.removeEventListener("storage", sync);
  };
}

function save(update: (previous: Saved) => Saved) {
  snapshot = update(read());
  try { localStorage.setItem(key, JSON.stringify(snapshot)); } catch {}
  events.forEach(callback => callback());
}

const lineKey = (line: Line) => `${line.slug}-${line.color}-${line.size}`;
const subtotal = (lines: Line[]) => lines.reduce((sum, line) => sum + (products.find(p => p.slug === line.slug)?.price ?? 0) * line.quantity, 0);

type Store = {
  wishlist: string[];
  toggle: (slug: string) => void;
  add: (product: Product, color: string, size: number, quantity: number) => void;
};

const StoreContext = createContext<Store | null>(null);

export function useStore() {
  const store = useContext(StoreContext);
  if (!store) throw new Error("The storefront provider is missing.");
  return store;
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const { bag, wishlist } = useSyncExternalStore(subscribe, read, () => empty);
  const [panel, setPanel] = useState<Panel | null>(null);
  const [order, setOrder] = useState<Order | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const count = bag.reduce((total, line) => total + line.quantity, 0);

  useEffect(() => {
    const element = dialog.current;
    if (panel && !element?.open) element?.showModal();
    if (!panel && element?.open) element.close();
    if (!panel) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = previous; };
  }, [panel]);

  function toggle(slug: string) {
    save(previous => ({
      ...previous,
      wishlist: previous.wishlist.includes(slug) ? previous.wishlist.filter(item => item !== slug) : [...previous.wishlist, slug],
    }));
  }

  function add(product: Product, color: string, size: number, quantity: number) {
    if (!product.available || !product.sizes.includes(size) || !product.variants.some(variant => variant.name === color)) return;
    const line = { slug: product.slug, color, size, quantity };
    save(previous => {
      const existing = previous.bag.some(item => lineKey(item) === lineKey(line));
      const bag = existing
        ? previous.bag.map(item => lineKey(item) === lineKey(line) ? { ...item, quantity: Math.min(99, item.quantity + quantity) } : item)
        : [...previous.bag, line];
      return { ...previous, bag };
    });
    setPanel("bag");
  }

  function change(line: Line, quantity: number) {
    save(previous => ({
      ...previous,
      bag: quantity > 0
        ? previous.bag.map(item => lineKey(item) === lineKey(line) ? { ...item, quantity: Math.min(99, quantity) } : item)
        : previous.bag.filter(item => lineKey(item) !== lineKey(line)),
    }));
  }

  const titles = { bag: "Your bag", wishlist: "Wishlist", menu: "Explore SOLEVA", checkout: "Demo checkout", order: "Demo order summary" };

  const nav = <>
    <Link href="/#shop" onClick={() => setPanel(null)}>Shop</Link>
    <Link href="/#collections" onClick={() => setPanel(null)}>Collections</Link>
    <Link href="/#lookbook" onClick={() => setPanel(null)}>Lookbook</Link>
    <Link href="/#story" onClick={() => setPanel(null)}>Our Story</Link>
  </>;

  function renderLines(lines: Line[], editable: boolean) {
    return lines.map(line => {
      const product = products.find(item => item.slug === line.slug);
      if (!product) return null;
      const variant = product.variants.find(item => item.name === line.color) ?? product.variants[0];
      return <article className="drawer-item" key={lineKey(line)}>
        <Image src={variant.image} alt={product.name} width={100} height={82} />
        <div>
          <Link href={`/products/${product.slug}`} onClick={() => setPanel(null)}>{product.name}</Link>
          <p>{line.color} · EU {line.size}</p>
          {editable ? <div className="line-controls">
            <button aria-label={`Decrease ${product.name} quantity`} onClick={() => change(line, line.quantity - 1)}>−</button>
            <span>{line.quantity}</span>
            <button aria-label={`Increase ${product.name} quantity`} onClick={() => change(line, line.quantity + 1)} disabled={line.quantity >= 99}>+</button>
            <button className="text-button" onClick={() => change(line, 0)}>Remove</button>
          </div> : <p>Quantity {line.quantity}</p>}
        </div>
        <span>{money(product.price * line.quantity)}</span>
      </article>;
    });
  }

  return <StoreContext.Provider value={{ wishlist, toggle, add }}>
    <a className="skip-link" href="#main">Skip to content</a>
    <div className="announcement">COMFORT LOOKS GOOD ON YOU.</div>
    <header className="header">
      <button className="icon-button mobile-menu" aria-label="Open menu" onClick={() => setPanel("menu")}><Menu size={22} /></button>
      <nav className="desktop-nav" aria-label="Main navigation">{nav}</nav>
      <Link className="wordmark" href="/" aria-label="SOLEVA home">SOLEVA<span>.</span></Link>
      <div className="header-actions">
        <Link className="icon-button search-link" href="/#shop-search" aria-label="Search products"><Search size={20} /></Link>
        <button className="icon-button" aria-label="Open wishlist" onClick={() => setPanel("wishlist")}><Heart size={20} /></button>
        <button className="icon-button bag-button" aria-label={`Open bag, ${count} items`} onClick={() => setPanel("bag")}><ShoppingBag size={20} /><span>{count}</span></button>
      </div>
    </header>
    {children}
    <dialog ref={dialog} className="drawer" aria-labelledby="drawer-title" onClose={() => setPanel(null)} onClick={event => { if (event.target === dialog.current) setPanel(null); }}>
      {panel && <div className="drawer-body">
        <div className="drawer-heading">
          <h2 id="drawer-title">{titles[panel]}</h2>
          <button className="icon-button" aria-label="Close panel" onClick={() => setPanel(null)}><X /></button>
        </div>
        {panel === "menu" && <nav className="drawer-nav" aria-label="Mobile navigation">{nav}<Link href="/#shop-search" onClick={() => setPanel(null)}>Search</Link><Link href="/#find" onClick={() => setPanel(null)}>Find Your Sole</Link></nav>}
        {panel === "wishlist" && (wishlist.length ? products.filter(item => wishlist.includes(item.slug)).map(product => <article className="drawer-item" key={product.slug}>
          <Image src={product.variants[0].image} alt={product.name} width={100} height={82} />
          <div><Link href={`/products/${product.slug}`} onClick={() => setPanel(null)}>{product.name}</Link><p>{money(product.price)}</p></div>
          <button className="icon-button" aria-label={`Remove ${product.name} from wishlist`} onClick={() => toggle(product.slug)}><X size={18} /></button>
        </article>) : <p>Save the pairs you love to find them here.</p>)}
        {panel === "bag" && (bag.length ? <>
          <div>{renderLines(bag, true)}</div>
          <div className="drawer-total"><span>Subtotal</span><strong>{money(subtotal(bag))}</strong></div>
          <button className="button filled" onClick={() => setPanel("checkout")}>Demo checkout</button>
        </> : <><p>Your bag is empty.</p><Link className="button filled" href="/#shop" onClick={() => setPanel(null)}>Explore the collection</Link></>)}
        {panel === "checkout" && <>
          <p>This is a fictional checkout. You’ll receive an on-screen summary, and no payment or shipment will be made.</p>
          <div>{renderLines(bag, false)}</div>
          <div className="drawer-total"><span>Demo total</span><strong>{money(subtotal(bag))}</strong></div>
          <form className="checkout-form" key="checkout" onSubmit={event => {
            event.preventDefault();
            if (!bag.length) return;
            const form = new FormData(event.currentTarget);
            setOrder({ lines: bag, total: subtotal(bag), name: String(form.get("name")).trim() });
            save(previous => ({ ...previous, bag: [] }));
            setPanel("order");
          }}>
            <label>First name for the summary<input name="name" required maxLength={60} pattern=".*\S.*" autoComplete="given-name" /></label>
            <button className="button filled" disabled={!bag.length}>Complete demo order</button>
          </form>
          <button className="text-button" onClick={() => setPanel("bag")}>Back to bag</button>
        </>}
        {panel === "order" && order && <>
          <p>Thanks, {order.name}. Here’s your SOLEVA demo order.</p>
          <div>{renderLines(order.lines, false)}</div>
          <div className="drawer-total"><span>Demo total</span><strong>{money(order.total)}</strong></div>
          <button className="button filled" onClick={() => setPanel(null)}>Continue browsing</button>
        </>}
      </div>}
    </dialog>
  </StoreContext.Provider>;
}
