"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart, Plus } from "lucide-react";
import { money, type Product } from "../catalog";
import { useStore } from "./store";

export function ProductCard({ product, color }: { product: Product; color?: string }) {
  const { wishlist, toggle } = useStore();
  const saved = wishlist.includes(product.slug);
  const variant = product.variants.find(item => item.name === color) ?? product.variants[0];
  const href = `/products/${product.slug}${variant === product.variants[0] ? "" : `?color=${encodeURIComponent(variant.name)}`}`;

  return <article className="product-card">
    <div className="product-photo">
      <Link href={href} aria-label={`View ${product.name}`}>
        <Image src={variant.image} alt={`${product.name} in ${variant.name}`} fill sizes="(max-width: 650px) 47vw, (max-width: 1000px) 32vw, 23vw" />
        <Image className="alternate" src={variant.alternate} alt="" fill sizes="(max-width: 650px) 47vw, (max-width: 1000px) 32vw, 23vw" />
      </Link>
      {(!product.available || product.newArrival || product.bestseller) && <span className="product-tag">{!product.available ? "Sold out" : product.newArrival ? "New" : "Bestseller"}</span>}
      <button className="icon-button product-heart" aria-label={`Wishlist ${product.name}`} aria-pressed={saved} onClick={() => toggle(product.slug)}><Heart size={19} fill={saved ? "currentColor" : "none"} /></button>
      {product.available && <Link className="icon-button quick-add" href={href + "#purchase"} aria-label={`Choose size and add ${product.name} to bag`}><Plus size={20} /></Link>}
    </div>
    <div className="product-caption"><Link href={href}>{product.name}</Link><span>{money(product.price)}</span></div>
    <p className="product-subtitle">{product.category} · {product.variants.length} colours</p>
  </article>;
}
