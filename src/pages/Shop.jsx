import { useSearchParams } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import { products } from "../data/Products";

const FILTERS = [["all", "All"], ["men", "Men"], ["women", "Women"]];

export default function Shop() {
  // The filter lives in the URL (?gender=men) so the nav links can deep-link to it
  const [params, setParams] = useSearchParams();
  const gender = params.get("gender") || "all";

  // Unisex shoes appear under both Men and Women
  const list = products.filter(
    (p) => gender === "all" || p.gender === gender || p.gender === "unisex"
  );

  return (
    <main className="page">
      <section className="section">
        <h1 className="section__title">Shop</h1>
        <div className="filters" role="group" aria-label="Filter by gender">
          {FILTERS.map(([value, label]) => (
            <button
              key={value}
              className="filters__btn"
              aria-pressed={gender === value}
              onClick={() => setParams(value === "all" ? {} : { gender: value })}
            >
              {label}
            </button>
          ))}
          <span className="filters__count">{list.length} styles</span>
        </div>
        <div className="grid">
          {list.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      </section>
    </main>
  );
}