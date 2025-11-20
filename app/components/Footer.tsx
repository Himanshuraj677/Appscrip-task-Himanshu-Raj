"use client";

import { useState } from "react";
import Image from "next/image";
import styles from "../styles/footer.module.css";
import { ChevronDown } from "../icons/ChevronDown";

export default function Footer() {
  const [open, setOpen] = useState({
    muse: false,
    links: false,
    follow: false,
  });

  const toggle = (k: keyof typeof open) =>
    setOpen({ ...open, [k]: !open[k] });

  return (
    <footer className={styles.footer}>
      {/* ---------------- TOP SECTION ---------------- */}
      <div className={styles.top}>
        {/* LEFT HALF */}
        <div className={styles.left}>
          <h3>BE THE FIRST TO KNOW</h3>
          <p>Sign up for updates from mettā muse.</p>

          <div className={styles.subscribeRow}>
            <input placeholder="Enter your e-mail..." />
            <button>SUBSCRIBE</button>
          </div>
        </div>

        {/* RIGHT HALF */}
        <div className={styles.right}>
          <h3>CONTACT US</h3>
          <p>+44 221 133 5360</p>
          <p>customercare@mettamuse.com</p>

          <h3 className={styles.currencyTitle}>CURRENCY</h3>
          <div className={styles.currencyRow}>
            <Image src="/icons/flag-us.svg" width={24} height={24} alt="US Flag" />
            <span>• USD</span>
          </div>

          <p className={styles.currencyNote}>
            Transactions will be completed in Euros and a currency reference is
            available on hover.
          </p>
        </div>
      </div>

      {/* LINE */}
      <div className={styles.line} />

      {/* ---------------- BOTTOM GRID ---------------- */}
      <div className={styles.bottom}>
        {/* Column 1 */}
        <div className={styles.column}>
          <div className={styles.mobHeader} onClick={() => toggle("muse")}>
            <h4>mettā muse</h4>
            <ChevronDown className={open.muse ? styles.rotate : ""} />
          </div>

          <ul className={`${styles.list} ${open.muse ? styles.open : ""}`}>
            <li>About Us</li>
            <li>Stories</li>
            <li>Artisans</li>
            <li>Boutiques</li>
            <li>Contact Us</li>
            <li>EU Compliances Docs</li>
          </ul>
        </div>

        {/* Column 2 */}
        <div className={styles.column}>
          <div className={styles.mobHeader} onClick={() => toggle("links")}>
            <h4>QUICK LINKS</h4>
            <ChevronDown className={open.links ? styles.rotate : ""} />
          </div>

          <ul className={`${styles.list} ${open.links ? styles.open : ""}`}>
            <li>Orders & Shipping</li>
            <li>Join/Login as a Seller</li>
            <li>Payment & Pricing</li>
            <li>Return & Refunds</li>
            <li>FAQs</li>
            <li>Privacy Policy</li>
            <li>Terms & Conditions</li>
          </ul>
        </div>

        {/* Column 3 */}
        <div className={styles.column}>
          <div className={styles.mobHeader} onClick={() => toggle("follow")}>
            <h4>FOLLOW US</h4>
            <ChevronDown className={open.follow ? styles.rotate : ""} />
          </div>

          <ul className={`${styles.list} ${open.follow ? styles.open : ""}`}>
            <li className={styles.iconsRow}>
              <Image src="/icons/instagram.svg" width={34} height={34} alt="Instagram" />
              <Image src="/icons/linkedin.svg" width={34} height={34} alt="LinkedIn" />
            </li>
          </ul>
        </div>

        {/* Column 4 — Payments */}
        <div className={styles.column}>
          <h4>mettā muse ACCEPTS</h4>

          <div className={styles.payments}>
            <Image src="/icons/shopay.svg" width={44} height={28} alt="Google Pay" />
            <Image src="/icons/mastercard.svg" width={44} height={28} alt="Mastercard" />
            <Image src="/icons/paypal.svg" width={44} height={28} alt="Paypal" />
            <Image src="/icons/amex.svg" width={44} height={28} alt="Amex" />
            <Image src="/icons/mastercard.svg" width={44} height={28} alt="Apple Pay" />
            <Image src="/icons/shopay.svg" width={44} height={28} alt="Shop Pay" />
          </div>
        </div>
      </div>

      {/* ---------------- COPYRIGHT ---------------- */}
      <div className={styles.copy}>
        Copyright © {new Date().getFullYear()} mettamuse. All rights reserved.
      </div>
    </footer>
  );
}
