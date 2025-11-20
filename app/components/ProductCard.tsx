// app/(store)/plp/ProductCard.tsx
"use client";

import styles from "../styles/productcard.module.css";
import type { Product } from "../data/product";
export default function ProductCard({ product }: { product: Product }) {
  const short = product.title.length > 36 ? product.title.slice(0, 36) + "..." : product.title;
  return (
    <article className={styles.card}>
      <a href={`/products/${product.id}`} className={styles.link}>
        <figure className={styles.figure}>
          <img src={product.image} alt={product.title} />
        </figure>
        <div className={styles.body}>
          <h3 className={styles.title}>{short}</h3>
          <p className={styles.meta}>Sign in or Create an account to see pricing</p>
        </div>
      </a>
    </article>
  );
}
