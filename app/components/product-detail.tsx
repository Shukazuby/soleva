"use client";

import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Heart, Minus, Plus, ZoomIn, ZoomOut } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { Suspense, useRef, useState } from "react";
import { money, products, type Product } from "../catalog";
import { ProductCard } from "./product-card";
import { useStore } from "./store";

export function SizeGuide() {
  return <div className="size-guide">
    <p>Trace your foot while standing. Measure heel to longest toe and choose the closest length. Between sizes? Choose the larger size.</p>
    <table><caption>Approximate foot length by EU size</caption><tbody>
      <tr><th scope="row">EU</th>{[36, 37, 38, 39, 40, 41, 42].map(size => <td key={size}>{size}</td>)}</tr>
      <tr><th scope="row">cm</th>{[22.8, 23.5, 24.2, 24.8, 25.5, 26.2, 26.8].map(length => <td key={length}>{length}</td>)}</tr>
    </tbody></table>
  </div>;
}

function Detail({ product, initialColor }: { product: Product; initialColor?: string | null }) {
  const [color, setColor] = useState(() => product.variants.find(item => item.name === initialColor)?.name ?? product.variants[0].name);
  const [size, setSize] = useState<number | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [angle, setAngle] = useState(0);
  const [zoom, setZoom] = useState(false);
  const [notice, setNotice] = useState("");
  const pointerStart = useRef<number | null>(null);
  const { add, wishlist, toggle } = useStore();
  const variant = product.variants.find(item => item.name === color) ?? product.variants[0];
  const saved = wishlist.includes(product.slug);
  const shots = [variant.image, variant.alternate];

  function changeAngle() {
    setZoom(false);
    setAngle(previous => 1 - previous);
  }

  return <main id="main" className="details-page">
    <div className="breadcrumb"><Link href="/#shop">Shop</Link><span>/</span><span>{product.category}</span></div>
    <div className="detail-grid">
      <section aria-label="Product gallery">
        <div className={`detail-photo ${zoom ? "zoomed" : ""}`} onPointerDown={event => {
          if ((event.target as HTMLElement).closest("button")) return;
          pointerStart.current = event.clientX;
          event.currentTarget.setPointerCapture(event.pointerId);
        }} onPointerUp={event => {
          if (pointerStart.current !== null && Math.abs(event.clientX - pointerStart.current) > 42) changeAngle();
          pointerStart.current = null;
        }} onPointerCancel={() => { pointerStart.current = null; }}>
          <Image key={shots[angle]} src={shots[angle]} alt={`${product.name} in ${color}, ${angle ? "top" : "side"} view`} fill sizes="(max-width: 800px) 100vw, 57vw" preload={angle === 0} draggable={false} />
          <button className="icon-button zoom-button" type="button" aria-label={zoom ? "Zoom out" : "Zoom in"} aria-pressed={zoom} onClick={() => setZoom(!zoom)}>{zoom ? <ZoomOut /> : <ZoomIn />}</button>
          <div className="angle-controls"><button className="icon-button" aria-label="Previous product view" onClick={changeAngle}><ChevronLeft /></button><span>{angle + 1} / {shots.length}</span><button className="icon-button" aria-label="Next product view" onClick={changeAngle}><ChevronRight /></button></div>
        </div>
        <div className="thumbnails">{shots.map((shot, index) => <button key={shot} className="thumbnail" aria-label={index ? "Show top view" : "Show side view"} aria-pressed={angle === index} onClick={() => { setAngle(index); setZoom(false); }}><Image src={shot} alt="" width={110} height={80} /></button>)}</div>
      </section>
      <section className="detail-info" aria-labelledby="product-name">
        <p className="eyebrow">{product.category}</p>
        <h1 id="product-name">{product.name}</h1>
        <p className="detail-price">{money(product.price)}</p>
        <p>{product.description}</p>
        <p className="stock">{product.available ? "In stock" : "Sold out"}</p>
        <fieldset className="options">
          <legend>Colour <strong>{color}</strong></legend>
          <div className="swatches">{product.variants.map(item => <button key={item.name} type="button" className="swatch" style={{ "--swatch": item.tone } as React.CSSProperties} aria-label={item.name} aria-pressed={color === item.name} onClick={() => { setColor(item.name); setZoom(false); }} />)}</div>
        </fieldset>
        <fieldset className="options" id="purchase">
          <legend>Size <strong>{size ? `EU ${size}` : "EU"}</strong></legend>
          <div className="sizes">{product.sizes.map(item => <button key={item} type="button" aria-pressed={size === item} onClick={() => { setSize(item); setNotice(""); }}>{item}</button>)}</div>
        </fieldset>
        <details className="info-accordion"><summary>Size guide</summary><SizeGuide /></details>
        <div className="purchase-row">
          <div className="quantity">
            <button className="icon-button" aria-label="Decrease quantity" disabled={quantity === 1} onClick={() => setQuantity(quantity - 1)}><Minus size={16} /></button>
            <span aria-live="polite">{quantity}</span>
            <button className="icon-button" aria-label="Increase quantity" disabled={quantity === 99} onClick={() => setQuantity(quantity + 1)}><Plus size={16} /></button>
          </div>
          <button className="button filled" disabled={!product.available} onClick={() => {
            if (!size) { setNotice("Choose your EU size to add this pair."); document.querySelector<HTMLButtonElement>("#purchase button")?.focus(); return; }
            add(product, color, size, quantity);
          }}>{product.available ? "Add to Bag" : "Sold out"}</button>
          <button className="icon-button detail-heart" aria-label="Save to wishlist" aria-pressed={saved} onClick={() => toggle(product.slug)}><Heart fill={saved ? "currentColor" : "none"} /></button>
        </div>
        <p className="notice" role="status">{notice}</p>
        <details className="info-accordion"><summary>Materials &amp; care</summary><p>{product.material}. {product.category === "Mules" ? "Use a dry suede brush and avoid soaking." : "Remove surface dirt with a soft, lightly damp cloth and air-dry away from direct heat."}</p></details>
      </section>
    </div>
    <section className="related"><h2 className="section-title">You might also like.</h2><div className="product-grid">
      {products.filter(item => item.slug !== product.slug && item.available).sort((a, b) => Number(b.category === product.category) - Number(a.category === product.category)).slice(0, 4).map(item => <ProductCard key={item.slug} product={item} />)}
    </div></section>
  </main>;
}

function SelectedDetail({ product }: { product: Product }) {
  const color = useSearchParams().get("color");
  return <Detail key={`${product.slug}-${color}`} product={product} initialColor={color} />;
}

export function ProductDetail({ product }: { product: Product }) {
  return <Suspense fallback={<Detail product={product} />}><SelectedDetail product={product} /></Suspense>;
}
