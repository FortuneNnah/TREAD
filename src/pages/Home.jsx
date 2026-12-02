import { Link } from "react-router-dom";
import TreadHero from "../components/TreadHero";
import ProductCard from "../components/ProductCard";
import Reviews from "../components/Reviews";
import { products } from "../data/Products";
import { AboutContent } from "./About";

export default function Home() {
  return (
    <main>
      <TreadHero />
      <div className="page">
        <AboutContent />
        <section className="section" id="new-this-season">
          <h2 className="section__title">New this season</h2>
          <div className="grid">
            {products.slice(0, 5).map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
          <Link className="btn" to="/shop">See all shoes</Link>
        </section>
        <Reviews />
      </div>
    </main>
  );
}