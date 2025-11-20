"use client";

import React, { useEffect, useState, useRef } from "react";
import styles from "../styles/plp.module.css";

import FilterSidebar from "./FilterSidebar/FilterSidebar";
import ProductCard from "./ProductCard";

import type { Product } from "../data/product";
import { ChevronRight } from "../icons/ChevronRight";

type Props = { products: Product[] };

export default function PLPClient({ products }: Props) {
  const [isMobile, setIsMobile] = useState(false);

  // Sidebar
  const [sidebarVisible, setSidebarVisible] = useState(true);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);

  // Sorting
  const [desktopSortOpen, setDesktopSortOpen] = useState(false);
  const desktopSortRef = useRef<HTMLDivElement>(null);

  const [mobileSortOpen, setMobileSortOpen] = useState(false);
  const mobileSortRef = useRef<HTMLDivElement>(null);

  // Detect mobile
  useEffect(() => {
    const update = () => setIsMobile(window.innerWidth <= 900);
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  // Close dropdowns on outside click
  useEffect(() => {
    function close(e: MouseEvent) {
      if (desktopSortOpen && desktopSortRef.current && !desktopSortRef.current.contains(e.target as Node)) {
        setDesktopSortOpen(false);
      }

      if (mobileSortOpen && mobileSortRef.current && !mobileSortRef.current.contains(e.target as Node)) {
        setMobileSortOpen(false);
      }
    }
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, [desktopSortOpen, mobileSortOpen]);

  return (
    <section className={styles.containerControls}>

      {/* ================= CONTROLS ================= */}
      <div className={styles.controlsRow}>

        {/* DESKTOP LEFT */}
        {!isMobile && (
          <div className={styles.controlsLeft}>
            <div className={styles.itemsInfo}>{products.length} ITEMS</div>

            <div className={styles.desktopFilterBtnWrap}>
              <ChevronRight size={12} />
              <button
                className={styles.hideFilter}
                onClick={() => setSidebarVisible((v) => !v)}
              >
                {sidebarVisible ? "HIDE FILTER" : "SHOW FILTER"}
              </button>
            </div>
          </div>
        )}

        {/* MOBILE BAR */}
        {isMobile && (
          <div className={styles.mobileControlsBar}>
            <button
              className={styles.mobileFilterBtn}
              onClick={() => setMobileDrawerOpen(true)}
            >
              FILTER
            </button>

            <div className={styles.vertLine} />

            <div ref={mobileSortRef} className={styles.sortWrapMobile}>
              <button
                className={styles.sortBtnMobile}
                onClick={() => setMobileSortOpen((v) => !v)}
              >
                RECOMMENDED
                <span className={`${styles.chevMobile} ${mobileSortOpen ? styles.open : ""}`}>▾</span>
              </button>

              {mobileSortOpen && (
                <div className={styles.sortPopup}>
                  <ul>
                    <li className={styles.active}><span className={styles.check}>✔</span>RECOMMENDED</li>
                    <li>NEWEST FIRST</li>
                    <li>POPULAR</li>
                    <li>PRICE : HIGH TO LOW</li>
                    <li>PRICE : LOW TO HIGH</li>
                  </ul>
                </div>
              )}
            </div>
          </div>
        )}

        {/* DESKTOP SORT */}
        {!isMobile && (
          <div className={styles.controlsRight}>
            <div className={styles.sortWrap} ref={desktopSortRef}>
              <button
                className={styles.sortBtn}
                onClick={() => setDesktopSortOpen((v) => !v)}
              >
                RECOMMENDED
                <span className={`${styles.chev} ${desktopSortOpen ? styles.open : ""}`}>▾</span>
              </button>

              {desktopSortOpen && (
                <div className={styles.sortPopup}>
                  <ul>
                    <li className={styles.active}><span className={styles.check}>✔</span>RECOMMENDED</li>
                    <li>NEWEST FIRST</li>
                    <li>POPULAR</li>
                    <li>PRICE : HIGH TO LOW</li>
                    <li>PRICE : LOW TO HIGH</li>
                  </ul>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* ================= CONTENT ================= */}
      <div className={styles.content}>

        {/* DESKTOP SIDEBAR */}
        {!isMobile && sidebarVisible && (
          <aside className={styles.sidebar}>
            <FilterSidebar />
          </aside>
        )}

        {/* GRID ALWAYS HERE */}
        <div className={styles.grid}>
          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>

      {/* ================= MOBILE DRAWER ================= */}
      {mobileDrawerOpen && (
        <>
          <div
            className={styles.backdrop}
            onClick={() => setMobileDrawerOpen(false)}
          />

          <aside className={styles.mobileDrawer}>
            <div className={styles.mobileDrawerHeader}>
              <button onClick={() => setMobileDrawerOpen(false)}>✕</button>
              <h4>FILTER</h4>
            </div>

            <div className={styles.mobileDrawerBody}>
              <FilterSidebar />
            </div>
          </aside>
        </>
      )}
    </section>
  );
}
