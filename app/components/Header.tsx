"use client";

import styles from "../styles/header.module.css";
import { Logo } from "../icons/Logo";
import { MenuIcon } from "../icons/Menu";
import { Search } from "../icons/Search";
import { Heart } from "../icons/Heart";
import { Cart } from "../icons/Cart";
import { User } from "../icons/User";

export default function Header() {
  return (
    <header className={styles.header}>

      {/* TOP ROW */}
      <div className={styles.inner}>

        {/* LEFT */}
        <div className={styles.left}>
          <button className={styles.menuButton}>
            <MenuIcon size={24} />
          </button>

          <Logo size={30} />
        </div>

        {/* CENTER */}
        <div className={styles.center}>LOGO</div>

        {/* RIGHT */}
        <div className={styles.right}>
          <Search size={22} />
          <Heart size={22} />
          <Cart size={22} />

          {/* Desktop only */}
          <div className={styles.desktopOnly}>
            <User size={22} />
          </div>

          <div className={`${styles.lang} ${styles.desktopOnly}`}>
            ENG <span>▾</span>
          </div>
        </div>

      </div>

      {/* SECOND ROW DESKTOP NAV */}
      <nav className={styles.desktopNav}>
        <a>SHOP</a>
        <a>SKILLS</a>
        <a>STORIES</a>
        <a>ABOUT</a>
        <a>CONTACT US</a>
      </nav>

    </header>
  );
}
