// app/(store)/plp/page.tsx
import { PRODUCTS } from "./data/product";
import PLPClient from "./components/PLPClient";
import Header from "./components/Header";
import Footer from "./components/Footer";
import styles from "./styles/plp.module.css";

export const dynamic = "force-dynamic";

export default function Page() {
  // Serve local products (SSR). Passing data as prop (serializable).
  const products = PRODUCTS;

  return (
    <>
      <Header />
      <main className={styles.main}>
        <section className={styles.hero}>
          <h1>DISCOVER OUR PRODUCTS</h1>
          <p className={styles.lead}>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. 
            <br />
            Officia veniam voluptates deserunt debitis expedita accusamus exercitationem sint vel!
          </p>
        </section>

        {/* Client interactive shell */}
        <PLPClient products={products} />

      </main>
      <Footer />
    </>
  );
}
