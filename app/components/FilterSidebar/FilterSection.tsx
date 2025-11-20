"use client";

import React, { useId, useState } from "react";
import styles from "./filtersidebar.module.css";

export default function FilterSection({ title, options = [], defaultOpen = false }: { title: string; options: string[]; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen);
  const id = useId();

  return (
    <div className={styles.section}>
      
      {/* Header */}
      <button
        className={styles.header}
        aria-expanded={open}
        aria-controls={`sect-${id}`}
        onClick={() => setOpen((s) => !s)}
      >
        <span className={styles.title}>{title}</span>
        <span className={`${styles.chev} ${open ? styles.rot : ""}`}>▾</span>
      </button>

      <div className={styles.smallLabel}>All</div>

      <div
        id={`sect-${id}`}
        className={`${styles.content} ${open ? styles.open : ""}`}
      >
        {options.length > 0 && (
          <button className={styles.unselect}>Unselect all</button>
        )}

        {options.map((opt) => (
          <label key={opt} className={styles.option}>
            <input type="checkbox" className={styles.checkbox} />
            <span>{opt}</span>
          </label>
        ))}
      </div>

      <div className={styles.separator} />
    </div>
  );
}
